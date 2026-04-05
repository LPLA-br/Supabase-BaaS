
import { ScrollArea } from "radix-ui";

import getUserTasksList from "@/actions/getUserTasksList"; // GAMBIARRA

export default async function GetUserTasksComponentsList( props: {tarefas:string} ) {
	'use server'
	const tarefas = await getUserTasksList( JSON.parse(await userDetails()) );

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
			<NewTask/>
		</ScrollArea.Root>
	);
}
