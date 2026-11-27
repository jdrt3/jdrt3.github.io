import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { SunMark } from "./SunMark";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("johndartisan@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {window.location.href = "mailto:johndartisan@gmail.com";}
  }
  return (
    <footer id="contact" className="relative scroll-mt-ds-3xl overflow-hidden border-t border-border bg-transparent text-foreground" data-oid="eafc3978c7" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[2400px] px-ds-lg pt-ds-2xl sm:px-ds-xl lg:px-ds-2xl lg:pt-ds-3xl 2xl:px-ds-3xl" data-oid="6b535b0c05">
        <div className="flex flex-wrap items-center justify-between gap-ds-lg" data-oid="201ff0f6e8">
          <p className="type-label uppercase text-primary" data-oid="f9fbaa5296" style={{ boxShadow: "0px 4px 6px 0px rgba(0,0,0,0.5)", color: "#ffffff", backgroundColor: "#5e00ff00", fontFamily: "Montserrat" }}>Good things start with a conversation.</p>
          <p className="type-caption flex items-center gap-ds-sm uppercase text-muted-foreground" data-oid="8009797ddf" style={{ fontFamily: "Montserrat" }}><span className="size-2 rounded-full bg-secondary" aria-hidden="true" data-oid="28734c6513" />Available for creative collaborations</p>
        </div>
        <div className="grid items-center gap-ds-xl py-ds-2xl lg:grid-cols-12 lg:py-ds-3xl" data-oid="6f69ccf5bd">
          <div className="lg:col-span-10" data-oid="8a9a116586">
            <h2 className="type-heading md:font-display md:text-display md:font-extrabold md:tracking-[var(--text-display--letter-spacing)]" data-oid="555556e55d" style={{ fontFamily: "Syne", fontSize: "90px" }}>{"LET'S MAKE SOMETHING"}<br data-oid="5148997398" />{"THAT "}<span className="text-primary" data-oid="64653b386f" style={{ color: "#5e00ff", fontFamily: "Syne" }}>{"MATTERS."}</span></h2>
            <div className="mt-ds-xl flex flex-wrap items-center gap-ds-lg" data-oid="a0c631962c">
              <a href="mailto:johndartisan@gmail.com" className="ds-button ds-button-primary gap-ds-xl px-ds-lg py-ds-md" data-oid="584b4526d3" style={{ backgroundColor: "#5e00ff", color: "#ffffff", fontFamily: "Montserrat" }}>Start a conversation <ArrowUpRight className="size-5" data-oid="a3c82fbc83" /></a>
              <button type="button" onClick={copyEmail} aria-label={copied ? "Email address copied" : "Copy johndartisan@gmail.com"} className="ds-button ds-button-secondary gap-ds-md border-border bg-transparent py-ds-md text-muted-foreground hover:border-foreground hover:bg-muted hover:text-foreground" data-oid="ddb9079d7d" data-oid-text-editable="false" data-oid-text-source="expression:7a2bdee60a93|element:span">{copied ? <Check className="size-4" data-oid="4624d31de5" /> : <Copy className="size-4" data-oid="1adaf2f752" />}<span aria-live="polite" data-oid="4bfaf279b2" style={{ fontFamily: "Montserrat" }}>{copied ? "Email copied" : "johndartisan@gmail.com"}</span></button>
            </div>
          </div>
          <SunMark className="hidden w-full text-primary lg:col-span-2 lg:block" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-ds-lg border-t border-border py-ds-lg" data-oid="8c1a6c8a82">
          <a href="#top" className="flex items-center gap-ds-sm" aria-label="SOL — back to top" data-oid="617c9e8d88"><SunMark className="size-6 text-primary" /><span className="type-heading" data-oid="f8097b8fab">sol.</span></a>
          <p className="type-caption uppercase text-muted-foreground" data-oid="2cb5ffb794">© 2026 SOL / John The Artisan</p>
          <p className="type-caption hidden uppercase text-muted-foreground xl:block" data-oid="26fc18fd5d">Made with intent. And a little soul.</p>
          <a href="#top" className="type-label flex items-center gap-ds-md uppercase hover:text-primary" data-oid="c14e126e6e">Back to top <ArrowUp className="size-4" data-oid="e1da0f1042" /></a>
        </div>
      </div>
    </footer>);

}