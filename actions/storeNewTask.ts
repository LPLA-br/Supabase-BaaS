"use server"

import { createClient } from '@/lib/supabase/client';

/**@author LPLA-br*/
export async function storeNewTask( formData: FormData ) {
	const supabase = createClient();

  const titulo = formData.get('titulo') as string;
  const descricao = formData.get('descricao') as string;

  const { error } = await supabase
    .from('tarefas')
    .insert({ titulo, descricao });

  if (error) {
    throw new Error(error.message);
  }

  return { success: true }
}

