"use client"

import "@radix-ui/themes/styles.css";
import { DataList} from "@radix-ui/themes";

export default function Tarefa( props: {titulo:string, descricao:string} ) {
	return (
		<DataList.Root>

			<DataList.Item>
				<DataList.Label> Titulo </DataList.Label>					
				<DataList.Value> {props.titulo} </DataList.Value>
			</DataList.Item>

			<DataList.Item>
				<DataList.Label> Descrição </DataList.Label>					
				<DataList.Value> {props.descricao} </DataList.Value>
			</DataList.Item>

		</DataList.Root>
	);
}

