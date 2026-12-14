import { profile, profilePhotoUrl } from "@/data/profile";

export function ProfilePhoto() {
  return (
    <div className="relative mx-auto size-36 sm:size-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 rounded-full bg-photo-glow opacity-40 motion-safe:animate-breathe"
      />
      <div className="relative size-full rounded-full bg-linear-to-br from-primary via-accent to-secondary p-[3px]">
        {profilePhotoUrl ? (
          <img
            src={profilePhotoUrl}
            alt={`Retrato de ${profile.name}`}
            width={160}
            height={160}
            fetchPriority="high"
            decoding="async"
            className="size-full rounded-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`Espaço reservado para a foto de ${profile.name}`}
            className="flex size-full items-center justify-center rounded-full bg-card"
          >
            <span className="font-display text-5xl font-semibold tracking-wide text-primary">
              {profile.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
