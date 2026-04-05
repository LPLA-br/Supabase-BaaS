import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { InfoIcon } from "lucide-react";
import { Suspense } from "react";

/** Obtém informações de usuário cadastrado.
 * @returns {Promise< null | string >} - dados JSON stringficados
*		*/
async function UserDetails(): Promise< null | string > {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return JSON.stringify(data.claims, null, 2);
}

export default function ProtectedPage() {
  return (
		<div className="flex-1 w-full flex flex-col gap-8 px-4 md:px-8 py-6">
			<Suspense>
				<UserDetails />
			</Suspense>

			<div className="w-full max-w-2xl">
				<div className="
					bg-accent/80 
					backdrop-blur-sm
					border border-accent-foreground/10
					text-sm 
					p-4 px-6 
					rounded-xl 
					text-foreground 
					flex items-center gap-4
					shadow-sm
					transition-all duration-200
					hover:shadow-md hover:bg-accent
				">
					
					<div className="
						flex items-center justify-center 
						w-8 h-8 
						rounded-full 
						bg-foreground/10
					">
						<InfoIcon size="16" strokeWidth={2} />
					</div>

					<span className="leading-relaxed">
						Página protegida por credenciais JWT
					</span>
				</div>
			</div>

		</div>
  );
}

/*
// UserDetails como componente dentro de Suspense
* */

