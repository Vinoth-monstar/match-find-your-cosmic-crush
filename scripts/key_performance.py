"""Extract a chroma-keyed actor at game resolution from a generated performance."""
import cv2
import numpy as np


def ram_frame_extender(art_path):
    """Recover the ram's cropped hooves from its registered illustration, preserving the filmed leap."""
    art = cv2.imread(str(art_path), cv2.IMREAD_UNCHANGED)
    alpha = art[:, :, 3:4] / 255
    reference = np.uint8(art[:, :, :3] * alpha + np.float32([40, 240, 0]) * (1-alpha))
    sift = cv2.SIFT_create(1600)
    keypoints, descriptors = sift.detectAndCompute(cv2.cvtColor(reference, cv2.COLOR_BGR2GRAY), art[:, :, 3])
    matcher = cv2.BFMatcher()

    def extend(frame):
        points, features = sift.detectAndCompute(cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY), None)
        matches = [m for m, n in matcher.knnMatch(descriptors, features, k=2) if m.distance < .73*n.distance]
        if len(matches) < 8:
            raise ValueError('Could not register the ram illustration to the film')
        src = np.float32([keypoints[m.queryIdx].pt for m in matches])
        dst = np.float32([points[m.trainIdx].pt for m in matches])
        transform, inliers = cv2.estimateAffinePartial2D(src, dst, ransacReprojThreshold=12)
        if transform is None or inliers.sum() < 8:
            raise ValueError('Unstable ram frame registration')
        h, w = frame.shape[:2]
        extended = cv2.warpAffine(reference, transform, (w, h+round(h*.45)),
                                  borderValue=tuple(map(int, frame[1,1])))
        # Blend above the knees so a moving cut-off hoof never floats over the extension.
        mix = np.clip((h-np.arange(h)-.215*h) / (.118*h), 0, 1).astype('float32')[:, None, None]
        extended[:h] = np.uint8(extended[:h]*(1-mix) + frame*mix)
        return extended
    return extend


def keyed_actor(frame):
    # Recover soft edge coverage from the backing's excess green. A tolerance preserves the teal fabric, fins and water.
    pixels = frame.astype(np.float32)
    blue, green, red = cv2.split(pixels)
    excess = green - np.maximum(blue, red)
    coverage = 1 - np.clip((excess - 30) / 110, 0, 1)
    # Remove reflected green from partially covered outline pixels before premultiplying.
    pixels[:, :, 1] = green - (1 - coverage) * np.maximum(0, excess - 3)
    alpha = np.uint8(255 * coverage)
    x, y, w, h = cv2.boundingRect(np.uint8(alpha > 64))
    if w < 4 or h < 4:
        raise ValueError('The guardian is missing from a performance frame')
    bgra = np.dstack((np.uint8(pixels * coverage[:, :, None]), alpha))
    return bgra[y:y+h, x:x+w], y+h


def performance_frames(path, count, resting, extend=None):
    """Match the final art's pixel scale while retaining changes in pose on earlier frames."""
    movie = cv2.VideoCapture(str(path))
    try:
        source_count = int(movie.get(cv2.CAP_PROP_FRAME_COUNT))
        if source_count < 2:
            raise ValueError(f'Unreadable performance: {path}')
        movie.set(cv2.CAP_PROP_POS_FRAMES, source_count - 1)
        ok, end = movie.read()
        if not ok:
            raise ValueError(f'Missing end frame: {path}')
        end_actor, end_bottom = keyed_actor(extend(end) if extend else end)
        end_h, end_w = end_actor.shape[:2]
        scale = min(resting.shape[1] / end_w, resting.shape[0] / end_h)
        movie.set(cv2.CAP_PROP_POS_FRAMES, 0)
        index = -1
        for sample in np.linspace(0, source_count - 1, count).round().astype(int):
            while index < sample:
                ok, frame = movie.read()
                if not ok:
                    raise ValueError(f'Incomplete performance: {path}')
                index += 1
            actor, bottom = keyed_actor(extend(frame) if extend else frame)
            actor = cv2.resize(actor, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
            # Carry vertical travel (leaps, hovering scales) through the moving crop.
            lift = max(0, min(round((end_bottom-bottom)*scale), round(resting.shape[0]*.25)))
            yield cv2.copyMakeBorder(actor, 0, lift, 0, 0, cv2.BORDER_CONSTANT) if lift else actor
    finally:
        movie.release()
