import type { StateData } from "@/data/types";
import { STATE_NAMES, type StateId } from "@/data/config";

interface Props {
  data: StateData;
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 text-2xl font-extrabold text-olive">{children}</h2>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-cream-dark px-3 py-1 text-sm font-semibold text-foreground">
      {children}
    </span>
  );
}

function FactRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-cream-dark/60 py-2 sm:flex-row sm:items-start sm:gap-4">
      <span className="text-sm font-bold uppercase tracking-wide text-muted sm:w-44">
        {label}
      </span>
      <span className="text-foreground">{value}</span>
    </div>
  );
}

export default function StateInfo({ data }: Props) {
  const { identity, geography, history } = data;

  return (
    <div className="space-y-10">
      {/* Identity strip */}
      <section className="rounded-2xl bg-cream-dark/40 p-5">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Pill>Capital: {identity.capital}</Pill>
          <Pill>Nickname: {identity.nickname}</Pill>
          <Pill>Joined Union: {identity.yearAdmitted} (#{identity.admittedOrder})</Pill>
        </div>
        <p className="mt-3 text-sm text-muted">
          <span className="font-semibold text-foreground">Flag:</span>{" "}
          {identity.flagDescription}
        </p>
      </section>

      {/* Geography */}
      <section>
        <SectionHeader>Geography</SectionHeader>
        <div className="space-y-1">
          <FactRow label="Region" value={geography.region} />
          <FactRow
            label="Borders"
            value={
              geography.borders.length === 0
                ? "None (it's surrounded by water or international borders)"
                : geography.borders
                    .map((b) => STATE_NAMES[b as StateId] ?? b)
                    .join(", ")
            }
          />
          <FactRow label="Area" value={geography.area} />
          <FactRow label="Population" value={geography.population} />
          <FactRow label="Largest city" value={identity.largestCity} />
          {identity.otherCities.length > 0 && (
            <FactRow
              label="Other cities"
              value={identity.otherCities.join(", ")}
            />
          )}
          <FactRow label="Climate" value={geography.climate} />
          <FactRow label="Biome" value={geography.biome.join(", ")} />
          <FactRow
            label="Highest peak"
            value={`${geography.highestPeak.name} — ${geography.highestPeak.height}`}
          />
          <FactRow label="Rivers" value={geography.rivers.join("; ")} />
          {geography.lakes && (
            <FactRow label="Lakes" value={geography.lakes.join("; ")} />
          )}
          {geography.coastline && (
            <FactRow label="Coastline" value={geography.coastline} />
          )}
          <FactRow
            label="National parks"
            value={geography.nationalParks.join(", ")}
          />
          <FactRow
            label="Landmarks"
            value={geography.landmarks.join(", ")}
          />
          <FactRow label="Known for" value={geography.knownFor.join("; ")} />
          {geography.subregions && (
            <FactRow
              label="Sub-regions"
              value={
                <div className="flex flex-wrap gap-2">
                  {geography.subregions.map((s) => (
                    <Pill key={s.id}>{s.label}</Pill>
                  ))}
                </div>
              }
            />
          )}
        </div>
      </section>

      {/* Real History */}
      <section>
        <SectionHeader>Real History</SectionHeader>
        <p className="mb-4 text-foreground">{history.admission}</p>

        <div className="mb-4">
          <h3 className="mb-1 text-sm font-bold uppercase tracking-wide text-muted">
            Native nations
          </h3>
          <p>{history.nativeNations.join(", ")}</p>
        </div>

        <div className="mb-4">
          <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
            Big events
          </h3>
          <ul className="list-disc space-y-2 pl-5">
            {history.bigEvents.map((evt, i) => (
              <li key={i}>{evt}</li>
            ))}
          </ul>
        </div>

        {history.famousPeople.length > 0 && (
          <div>
            <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
              Famous people
            </h3>
            <ul className="space-y-3">
              {history.famousPeople.map((p) => (
                <li key={p.name} className="rounded-lg bg-cream-dark/40 p-3">
                  <div className="font-bold text-olive">{p.name}</div>
                  <div className="text-sm text-foreground">{p.description}</div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
