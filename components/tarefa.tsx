"use client"

import "@radix-ui/themes/styles.css";
import { DataList} from "@radix-ui/themes";

export default function Tarefa( props: {titulo:string, descricao:string} ) {
	return (
		<div className=" w-full rounded-xl border border-border/50 bg-background p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:border-border ">

			<DataList.Root className="flex flex-col gap-4">

				<DataList.Item className="flex flex-col gap-1">
					<DataList.Label className=" text-xs font-medium uppercase tracking-wide text-muted-foreground ">
						Título
					</DataList.Label>

					<DataList.Value className=" text-base font-semibold text-foreground ">
						{props.titulo}
					</DataList.Value>
				</DataList.Item>

				<DataList.Item className="flex flex-col gap-1">
					<DataList.Label className=" text-xs font-medium uppercase tracking-wide text-muted-foreground ">
						Descrição
					</DataList.Label>

					<DataList.Value className=" text-sm text-foreground/90 leading-relaxed ">
						{props.descricao}
					</DataList.Value>
				</DataList.Item>

			</DataList.Root>

		</div>
	);
}

