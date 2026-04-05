"use client";

import { Button } from "@radix-ui/themes";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { storeNewTask } from "@/actions/storeNewTask";
import { TaskData } from "@/DTO/taskData";

/* TODO: Utilizar ZOD para elaboração de schemas de
* verificação para o react-hook-form. */
export default function NewTask() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TaskData>();

	const [etapas, setEtapas] = useState<number>(0);

  async function onSubmit(data: TaskData) {
		try {
			console.log("submissão falsa: dados = ", data );
			//await storeNewTask( data ); //RLS ?
		} catch ( err ) {
			console.error( err );
		}
  }

	if ( etapas === 0 )
	{
		return (
			<Button onClick={()=>{setEtapas(1)}}> Nova tarefa </Button>
		);
	}
	else if ( etapas === 1 )
	{
		return (
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="
					w-full max-w-md
					mx-auto
					flex flex-col gap-5
					p-6
					rounded-xl
					border border-border/50
					shadow-sm
				"
			>
				<h2 className="text-lg font-semibold">
					Nova Tarefa
				</h2>

				{/* Título */}
				<div className="flex flex-col gap-1">
					<label className="text-sm font-medium">
						Título
					</label>
					<input
						type="text"
						{...register("titulo", {
							required: "Título é obrigatório",
							minLength: {
								value: 3,
								message: "Mínimo de 3 caracteres",
							},
						})}
						className="
							px-3 py-2
							rounded-md
							border
							focus:outline-none
							focus:ring-2
							focus:ring-blue-500
						"
					/>
					{errors.titulo && (
						<span className="text-xs text-red-500">
							{errors.titulo.message}
						</span>
					)}
				</div>

				{/* Descrição */}
				<div className="flex flex-col gap-1">
					<label className="text-sm font-medium">
						Descrição
					</label>
					<textarea
						{...register("descricao", {
							required: "Descrição é obrigatória",
							minLength: {
								value: 5,
								message: "Mínimo de 5 caracteres",
							},
						})}
						className="
							px-3 py-2
							rounded-md
							border
							resize-none
							focus:outline-none
							focus:ring-2
							focus:ring-blue-500
						"
						rows={4}
					/>
					{errors.descricao && (
						<span className="text-xs text-red-500">
							{errors.descricao.message}
						</span>
					)}
				</div>

				<button
					type="submit"
					disabled={isSubmitting}
					className="
						mt-2
						py-2
						rounded-md
						bg-blue-600
						text-white
						font-medium
						hover:bg-blue-700
						transition-colors
						disabled:opacity-50
					"
				>
					{isSubmitting ? "Salvando..." : "Salvar"}
				</button>
				<button
					onClick={()=>{setEtapas(0)}}
					className="
						mt-2
						py-2
						rounded-md
						bg-red-600
						text-white
						font-medium
						hover:bg-red-700
						transition-colors
						disabled:opacity-50
					"
				>
					Cancelar
				</button>
			</form>
		);
	}
}
