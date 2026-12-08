import { useEffect, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { UserRound } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

export function CustomerPicture({path, className = 'customer-picture-thumb', alt = 'Customer profile', fallback}: {path: string; className?: string; alt?: string; fallback?: ReactNode}) {
  const {data} = useQuery({
    queryKey: ['customer-picture-download', path],
    enabled: Boolean(path),
    queryFn: async () => {
      const bucket = path.startsWith('documents/') ? 'admin-documents' : 'customer-pictures';
      const result = await supabase.storage.from(bucket).download(path);
      if (result.error) throw new Error('Picture unavailable');
      return URL.createObjectURL(result.data);
    },
    staleTime: 30000,
    refetchInterval: 30000,
    retry: false,
  });

  useEffect(() => {
    if (!data) return;
    return () => URL.revokeObjectURL(data);
  }, [data]);

  return data
    ? <img className={className} src={data} alt={alt}/>
    : <>{fallback ?? <span className="mini-avatar"><UserRound size={14}/></span>}</>;
}
