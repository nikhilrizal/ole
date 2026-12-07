import { ThemePicker } from "@/components/theme-picker";
import Image from "next/image";

const cloudLayers = [
  "bottom-[23%] left-[4%] w-[min(58vw,920px)] opacity-50 [--cloud-duration:45s] [--cloud-delay:-12s]",
  "right-[12%] bottom-[29%] w-[min(54vw,860px)] opacity-45 [--cloud-duration:50s] [--cloud-delay:-36s]",
  "bottom-[43%] left-[17%] w-[min(36vw,580px)] opacity-35 [--cloud-duration:62s] [--cloud-delay:-24s]",
  "right-[3%] bottom-[47%] w-[min(32vw,500px)] opacity-35 [--cloud-duration:56s] [--cloud-delay:-46s]",
  "right-[25%] bottom-[35%] w-[min(42vw,670px)] opacity-40 [--cloud-duration:52s] [--cloud-delay:-27s]",
  "bottom-[57%] left-[8%] w-[min(28vw,430px)] opacity-30 [--cloud-duration:67s] [--cloud-delay:-13s]",
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative isolate flex min-h-dvh justify-center overflow-hidden md:items-center md:p-6">
      <div className="absolute right-3 top-3 z-10 rounded-full bg-surface"><ThemePicker /></div>
      <input
        id="pause-auth-clouds"
        type="checkbox"
        className="peer sr-only hidden motion-safe:md:block"
      />
      <label
        htmlFor="pause-auth-clouds"
        className="absolute bottom-3 left-4 hidden cursor-pointer rounded bg-page/90 px-2 py-1 text-xs text-ink underline peer-focus-visible:outline-2 peer-focus-visible:outline-brand motion-safe:md:block"
      >
        Pause clouds
      </label>
      <div
        aria-hidden="true"
        className="auth-backdrop pointer-events-none absolute inset-0 -z-10 hidden bg-[url('/brand/himalayan-sunset-monastery.png')] bg-[length:100%_auto] bg-bottom bg-no-repeat md:block"
      >
        {cloudLayers.map((layer) => (
          <Image
            key={layer}
            src="/brand/himalayan-cloud.png"
            alt=""
            width={1080}
            height={360}
            sizes="(min-width: 1600px) 920px, 58vw"
            className={`auth-cloud absolute h-auto ${layer}`}
          />
        ))}
      </div>
      <div className="flex w-full flex-col overflow-hidden bg-surface md:max-w-sm md:rounded-panel md:border md:border-brand-soft/60">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-7 sm:px-7 md:flex-none md:px-8 md:py-9">
          {children}
        </div>
        <div className="relative aspect-[3/1] shrink-0">
          <Image
            src="/brand/Warm Orange Mountain Cityscape.png"
            alt=""
            fill
            sizes="(min-width: 768px) 384px, 100vw"
            className="object-cover [mask-image:linear-gradient(to_bottom,transparent,black_38%)]"
          />
        </div>
      </div>
    </main>
  );
}
