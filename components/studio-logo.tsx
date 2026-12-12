import Image from "next/image";

export function StudioLogo() {
  return (
    <Image
      className="studio-logo"
      src="/pr-axis.svg"
      width={528}
      height={120}
      alt="pr-axis dev"
      loading="eager"
      unoptimized
    />
  );
}

export function StudioMark({ avatar = false }: { avatar?: boolean }) {
  return (
    <Image
      className={avatar ? "studio-avatar" : "studio-mark"}
      src={avatar ? "/pr-axis-avatar.svg" : "/pr-axis-mark.svg"}
      width={40}
      height={40}
      alt=""
      unoptimized
    />
  );
}
