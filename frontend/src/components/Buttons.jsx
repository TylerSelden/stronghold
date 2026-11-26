const buttonStyle = "cursor-pointer font-bold w-full py-3 rounded-lg active:brightness-110 transition-all duration-75";

export function AuthenticateButton() {
	return (
		<button className={`${buttonStyle} bg-accent hover:bg-accent-hover text-accent-fg`}>
			<img src="/images/key.svg" alt="key" className="inline-block w-5 h-5 mr-2" />
			Unlock Vault
		</button>
	);
}

export function StandaloneButton() {
	return (
		<button className={`${buttonStyle} border border-line hover:border-surface-2 hover:bg-surface-2 hover:bg-accent-hover text-fg`}>
			Continue without Vault
		</button>
	);
}
