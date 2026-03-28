"use client"

import { useState } from "react";
import { Box, Button } from "@radix-ui/themes";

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
			<Box>
				<h2> DEFINA A NOVA TAREFA </h2>
				<input id="titulo"	 onChange={e => setTitulo(e.target.value)} type="text"></input>
				<input id="descricao" onChange={e => setDescricao(e.target.value)} type="text"></input>
				<Button onClick={()=>{setEtapas(0)}}> SALVAR </Button>
			</Box>
		);
	}
}

