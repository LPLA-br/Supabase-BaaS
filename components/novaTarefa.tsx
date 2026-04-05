"use client"

import { useState } from "react";
import { Box, Flex, Text, Heading, TextField, Button } from "@radix-ui/themes";

import { storeNewTask } from "@/actions/storeNewTask";

export default function NovaTarefa() {

	const [titulo, setTitulo] = useState<string>("");
	const [descricao, setDescricao ] = useState<string>("");

	const [etapas, setEtapas] = useState<number>(0);

	if ( etapas === 0 ) {
		return (
			<Button onClick={()=>{setEtapas(1)}}> Nova tarefa </Button>
		);
	}
	else if ( etapas === 1 ) {
		return (
			<Flex className="w-full py-10">
				
				<Box className=" w-full max-w-md rounded-xl border border-gray-300/40 bg-white/70 backdrop-blur p-6 shadow-sm " >

					<Flex direction="column" gap="5">

						<Heading size="4">
							Defina a nova tarefa
						</Heading>

						{/* Campo Título */}
						<Flex direction="column" gap="2">
							<Text size="2" weight="medium" color="gray">
								Título
							</Text>
							<TextField.Root placeholder="Exemplo: Cozinhar" value={descricao} onChange={e => setTitulo(e.target.value)}>
								<TextField.Slot>
								</TextField.Slot>
							</TextField.Root>
						</Flex>

						{/* Campo Descrição */}
						<Flex direction="column" gap="2">
							<Text size="2" weight="medium" color="gray">
								Descrição
							</Text>
							<TextField.Root placeholder="Exemplo: Fazer uma panela de feijão." value={descricao} onChange={e => setDescricao(e.target.value)}>
								<TextField.Slot>
								</TextField.Slot>
							</TextField.Root>
						</Flex>

						{/* Ação */}
						<Button size="3" className="mt-2 w-full" onClick={() => setEtapas(0)} >
							Salvar
						</Button>

					</Flex>

				</Box>

			</Flex>
);
	}
}

