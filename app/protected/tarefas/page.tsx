import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";

import { ScrollArea } from "radix-ui";

import Tarefa from "@/components/tarefa";
import NovaTarefa from "@/components/novaTarefa";

async function UserDetails(): Promise< string > {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return JSON.stringify(data.claims, null, 2);
}

async function GetUserTasksComponentsList() {
	'use server'
	const supabase = await createClient();
	const tarefas = await supabase.from('tarefas').select();

	return (
		<ScrollArea.Root>
			<ScrollArea.Viewport>
				{ 
					( tarefas.data !== null ?
						tarefas.data.map(t=>{
							return (
								<Tarefa key={t.id} titulo={t.titulo} descricao={t.descricao}/>
							)
						})
						:
						<></>
					)
				}
			</ScrollArea.Viewport>
			<NovaTarefa/>
		</ScrollArea.Root>
	);
}

async function GetUserEmail() {
	const userData = JSON.parse(await UserDetails());
	return userData.email;
}

export default async function ProtectedPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-12">
			<Suspense>
				<h1> Olá <GetUserEmail/> seja bem vindo ao teu setor pessoal de tarefas. </h1>
				<GetUserTasksComponentsList/>
			</Suspense>
    </div>
  );
}

