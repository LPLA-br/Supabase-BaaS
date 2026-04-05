import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <div className="flex-1 w-full flex flex-col gap-20 items-center">

        <nav className="w-full flex justify-center border-b border-b-foreground/10 h-16">
          <div className="w-full max-w-5xl flex justify-between items-center p-3 px-5 text-sm">
            <div className="flex gap-5 items-center font-semibold">
              <Link href={"/"}> Início </Link>
            </div>
            {!hasEnvVars ? (
              <EnvVarWarning />
            ) : (
              <Suspense>
                <AuthButton />
              </Suspense>
            )}
          </div>
        </nav>

			<div className="flex w-full min-h-screen bg-background">

				{/* Sidebar */}
				<nav className=" w-64 shrink-0 flex flex-col p-6 gap-6 bg-blue-100/70 backdrop-blur-sm border-r border-blue-300/30 ">
					<span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						Navegação
					</span>
					<Link href="/protected/tarefas" className=" px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-blue-300/40 transition-colors " >
						Tarefas
					</Link>
					<Link href="/protected/papagaio/teste" className=" px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-blue-300/40 transition-colors " >
						Papagaio teste
					</Link>
				</nav>

				{/* Conteúdo */}
				<main className=" flex-1 flex justify-center p-6 md:p-10 ">
					<div className=" w-full max-w-5xl flex flex-col gap-8 ">
						{children}
					</div>
				</main>
			</div>

        <footer className="w-full flex items-center justify-center border-t mx-auto text-center text-xs gap-8 py-16">
          <p>
            Powered by{"LPLA-br tecnologias"}
            <a
              href="https://supabase.com/?utm_source=create-next-app&utm_medium=template&utm_term=nextjs"
              target="_blank"
              className="font-bold hover:underline"
              rel="noreferrer"
            >
              Supabase
            </a>
          </p>
          <ThemeSwitcher />
        </footer>

      </div>
    </main>
  );
}
