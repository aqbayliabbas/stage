import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
    return (
        <div className="flex min-h-screen bg-[#0a0a0b] overflow-hidden">
            {/* Left Panel — Brand Statement */}
            <div className="hidden lg:flex lg:w-[60%] flex-col justify-between p-20 relative overflow-hidden bg-[#0a0a0b] dots-dark">
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary-yellow/10 blur-[150px] rounded-full" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-primary-yellow/5 blur-[150px] rounded-full" />

                <div className="z-10 text-[32px] font-serif font-bold tracking-tighter text-white">Stage</div>

                <div className="z-10 max-w-xl">
                    <h1 className="font-serif text-[64px] leading-[0.9] font-bold tracking-tighter text-white mb-8">
                        "Your brand starts<br />
                        with strategy.<br />
                        Not a logo."
                    </h1>
                    <p className="text-zinc-400 text-xl font-medium">Join 200+ founders who launched with clarity.</p>
                </div>

                <div className="z-10">
                    <div className="text-zinc-500 text-sm font-medium tracking-wide">© 2026 Stage Studio</div>
                </div>
            </div>

            {/* Right Panel — Form */}
            <div className="w-full lg:w-[40%] flex items-center justify-center p-8 bg-white noise overflow-y-auto">
                <div className="w-full max-w-[450px]">
                    <SignUp />

                    <div className="mt-8 text-center">
                        <p className="text-zinc-500 text-xs leading-relaxed">
                            🔒 Secure checkout powered by Stripe.<br />
                            Cancel anytime.
                        </p>

                        <div className="mt-12 bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                            <p className="text-near-black italic text-sm mb-2">
                                "Stage gave me more clarity in 30 minutes than 3 months of trying to figure it out alone."
                            </p>
                            <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest">
                                — Karim T., SaaS founder
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
