'use server'

import { createClient } from "@/lib/supabase/server";

export default async function getUserTasksList( sub: string ) {
	const supabase = await createClient();
	return await supabase.from('tarefas').select();
}
