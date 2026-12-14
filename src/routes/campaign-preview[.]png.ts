import { createFileRoute } from '@tanstack/react-router'

export const Route=createFileRoute('/campaign-preview.png')({server:{handlers:{GET:async()=>{
  const {campaignPreview}=await import('@/lib/campaign-preview.server')
  const png=await campaignPreview()
  return new Response(new Blob([png.buffer as ArrayBuffer],{type:'image/png'}),{headers:{'Content-Type':'image/png','Cache-Control':'public, max-age=86400'}})
}}}})
