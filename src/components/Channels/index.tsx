import { channels } from "@content";
import { SectionHeader } from "@/components/SectionHeader";
import { SocialLink } from "@/components/SocialLink";
import styles from "./styles.module.scss";

export function Channels() {
  if (channels.links.length === 0) return null;
  return (
    <section className={styles.root} id="channels" aria-labelledby="channels-title">
      <SectionHeader id="channels-title" kicker={channels.kicker} title={channels.title} lede={channels.lede} />
      <div className={styles.grid}>
        {channels.links.map((link) => (
          <SocialLink key={link.href} link={link} />
        ))}
      </div>
    </section>
  );
}
