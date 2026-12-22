type ThankYouSearchParams = Promise<{
    name?: string | string[];
    reference?: string | string[];
}>;

function single(value: string | string[] | undefined): string {
    const text = Array.isArray(value) ? value[0] : value;
    return (text ?? "").trim().slice(0, 120);
}

export default async function ThankYouDetails({
    searchParams,
}: {
    searchParams: ThankYouSearchParams;
}) {
    const params = await searchParams;
    const name = single(params.name);
    const reference = single(params.reference);

    return (
        <div className="mx-auto max-w-[720px] rounded-[18px] border border-RC_border bg-background px-6 py-10 text-center sm:px-10 sm:py-14">
            <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-RC_Green/15 text-RC_Green">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8"
                    aria-hidden="true"
                >
                    <path d="M20 6 9 17l-5-5" />
                </svg>
            </span>

            <h2 className="text-2xl font-extrabold text-primary sm:text-3xl">
                Thank you{name ? `, ${name}` : ""}!
            </h2>

            <p className="mx-auto mt-4 max-w-[520px] text-sm leading-6 text-desc">
                Your quote request has been received and sent to our packaging team.
                We&apos;ll review your specifications and get back to you shortly with
                pricing and a digital proof.
            </p>

            {reference && (
                <div className="mx-auto mt-7 inline-flex flex-col items-center rounded-xl border border-RC_border bg-white px-6 py-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-desc">
                        Quote Reference
                    </span>
                    <span className="mt-1 text-lg font-extrabold text-primary">
                        {reference}
                    </span>
                </div>
            )}
        </div>
    );
}
