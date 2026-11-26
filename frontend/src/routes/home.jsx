import { FaGithub } from "react-icons/fa";

import Logo from "../components/Logo";
import { AuthenticateButton, StandaloneButton } from "../components/Buttons";

export default function Home() {
	return (
		<div className="p-4 flex flex-col items-center justify-center min-h-screen bg-radial-[circle_60vh_at_50%_0%] from-accent-soft to-transparent">
			<div className="flex flex-col gap-5 items-center justify-center w-full max-w-md p-8 pb-5 bg-surface border-1 border-line rounded-3xl shadow-xl">
				<Logo />
				<h2 className="text-4xl leading-snug font-bold text-center">Your passwords. <br/> Never stored.</h2>

				<p className="text-md text-center text-muted">An open-source stateless password manager based entirely around security keys</p>

				<br />

				<AuthenticateButton />

				<div className="flex gap-2 w-full items-center justify-center">
					<div className="border border-line h-0 grow"></div>
					<p className="text-muted">or</p>
					<div className="border border-line h-0 grow"></div>
				</div>

				<StandaloneButton />

				<footer className="flex gap-2 items-center justify-center text-muted border-t border-line pt-4 mt-2 w-full">
					<p>Made with ❤️ by <a href="https://github.com/TylerSelden" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">TylerSelden</a></p>
				</footer>
			</div>
		</div>
	);
}
