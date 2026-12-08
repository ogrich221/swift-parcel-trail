import {useState} from 'react';
import {toast} from 'sonner';
import {supabase} from '@/integrations/supabase/client';
import {Button} from '@/components/ui/button';
import {ExternalLink} from 'lucide-react';

export function PrivateUpload({label,name,path=''}:{label:string;name:string;path?:string}) {
  const [saved,setSaved]=useState(path);
  const [busy,setBusy]=useState(false);

  async function openPrivateFile() {
    const {data,error}=await supabase.storage.from('admin-documents').download(saved);
    if (error) {
      toast.error('File could not be opened. Your access may have changed.');
      return;
    }
    const url=URL.createObjectURL(data);
    window.open(url,'_blank','noopener,noreferrer');
    window.setTimeout(()=>URL.revokeObjectURL(url),60000);
  }

  return <label>{label}<input type="hidden" name={name} value={saved}/><input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" disabled={busy} onChange={async e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>5*1024*1024){toast.error('Files must be no larger than 5 MB.');return;}setBusy(true);const extension=file.type==='application/pdf'?'pdf':file.type==='image/png'?'png':file.type==='image/webp'?'webp':'jpg';const filename=`documents/${crypto.randomUUID()}.${extension}`;const {error}=await supabase.storage.from('admin-documents').upload(filename,file);if(error)toast.error('Private file upload failed.');else{setSaved(filename);toast.success('Private file uploaded. Save this record to attach it.');}setBusy(false);}}/>{saved&&<small>Private file attached <Button type="button" variant="link" size="sm" onClick={()=>void openPrivateFile()}><ExternalLink/>View</Button></small>}</label>;
}
