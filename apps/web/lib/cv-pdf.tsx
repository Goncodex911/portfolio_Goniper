import path from "node:path";
import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import { byNewest, byNewestDate, formatMonth, formatPeriod, groupSkills } from "@portfolio/shared";
import { getDictionary, type Locale } from "@portfolio/shared/i18n";
import type { Cv } from "@portfolio/shared";

// Server/build only: never import this from a client component.
const fonts = path.join(process.cwd(), "assets/fonts");
Font.register({
  family: "BeVietnamPro",
  fonts: [
    { src: path.join(fonts, "BeVietnamPro-Regular.ttf") },
    { src: path.join(fonts, "BeVietnamPro-SemiBold.ttf"), fontWeight: 600 },
  ],
});
// The default English hyphenation splits Vietnamese syllables badly.
Font.registerHyphenationCallback((word) => [word]);

const muted = "#555";
const s = StyleSheet.create({
  page: {
    fontFamily: "BeVietnamPro",
    // Ligatures turn "fi" into one glyph, and copied text (what an ATS reads) loses the "i".
    fontFeatureSettings: { liga: false },
    fontSize: 9.5,
    lineHeight: 1.4,
    padding: 36,
    color: "#111",
  },
  name: { fontSize: 20, lineHeight: 1.3, fontWeight: 600 },
  headline: { fontSize: 11, marginTop: 2 },
  contact: { color: muted, marginTop: 4 },
  link: { color: muted, textDecoration: "none" },
  h2: {
    fontSize: 11.5,
    fontWeight: 600,
    marginTop: 12,
    marginBottom: 4,
    paddingBottom: 2,
    borderBottomWidth: 0.75,
    borderBottomColor: "#bbb",
  },
  item: { marginBottom: 6 },
  title: { fontWeight: 600 },
  meta: { color: muted },
  bullet: { marginLeft: 8 },
});

/** "Nguyễn Lương Hiếu Thuận" → "Nguyen-Luong-Hieu-Thuan-CV-EN.pdf" */
export const cvFileName = (fullName: string, lang: Locale) =>
  `${fullName
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .trim()
    .split(/\s+/)
    .join("-")}-CV-${lang.toUpperCase()}.pdf`;

// Keeps a heading from sitting alone at the bottom of a page.
const H2 = ({ children }: { children: string }) => (
  <Text style={s.h2} minPresenceAhead={40}>
    {children}
  </Text>
);

function CvDocument({ lang, cv }: { lang: Locale; cv: Cv }) {
  const { profile: p, languages, awards } = cv;
  const dict = getDictionary(lang);
  const experience = [...cv.experience].sort(byNewest);
  const education = [...cv.education].sort(byNewest);
  const projects = [...cv.projects].sort(byNewest);
  const certificates = [...cv.certificates].sort(byNewestDate);

  return (
    <Document title={`${p.fullName} — CV`} author={p.fullName} language={lang}>
      <Page size="A4" style={s.page}>
        <Text style={s.name}>
          {p.fullName} ({p.nickname})
        </Text>
        <Text style={s.headline}>{p.headline[lang]}</Text>
        <Text style={s.contact}>
          {p.roles.join(" · ")} · {p.location[lang]}
        </Text>
        <Text style={s.contact}>
          <Link src={`mailto:${p.email}`} style={s.link}>
            {p.email}
          </Link>
          {" · "}
          <Link src={p.links.github} style={s.link}>
            {p.links.github}
          </Link>
          {" · "}
          <Link src={p.links.linkedin} style={s.link}>
            {p.links.linkedin}
          </Link>
        </Text>

        <H2>{dict.sections.about}</H2>
        <Text>{p.about[lang]}</Text>

        <H2>{dict.sections.experience}</H2>
        {experience.map((e) => (
          <View key={e.id} style={s.item} wrap={false}>
            <Text style={s.title}>
              {e.role[lang]} · {e.company}
            </Text>
            <Text style={s.meta}>
              {formatPeriod(e, lang)} · {dict.experienceType[e.type]} · {e.location[lang]}
            </Text>
            <Text>{e.summary[lang]}</Text>
            {e.highlights.map((h) => (
              <Text key={h.en} style={s.bullet}>
                • {h[lang]}
              </Text>
            ))}
            <Text style={s.meta}>{e.tech.join(", ")}</Text>
          </View>
        ))}

        <H2>{dict.sections.projects}</H2>
        {projects.map((pr) => (
          <View key={pr.id} style={s.item} wrap={false}>
            <Text style={s.title}>
              {pr.name} · {pr.subtitle[lang]}
            </Text>
            <Text style={s.meta}>
              {formatPeriod(pr, lang)} · {pr.role[lang]}
            </Text>
            {pr.highlights.map((h) => (
              <Text key={h.en} style={s.bullet}>
                • {h[lang]}
              </Text>
            ))}
            <Text style={s.meta}>{pr.tech.join(", ")}</Text>
          </View>
        ))}

        <H2>{dict.sections.skills}</H2>
        {groupSkills(cv.skills).map(({ group, skills }) => (
          <Text key={group}>
            <Text style={s.title}>{dict.zones[group]}: </Text>
            {skills.map((sk) => sk.name).join(", ")}
          </Text>
        ))}

        <H2>{dict.sections.education}</H2>
        {education.map((ed) => (
          <View key={ed.id} style={s.item} wrap={false}>
            <Text style={s.title}>{ed.school[lang]}</Text>
            <Text style={s.meta}>
              {ed.degree[lang]} · {ed.field[lang]} · {formatPeriod(ed, lang)}
            </Text>
          </View>
        ))}

        <H2>{dict.sections.languages}</H2>
        {languages.map((l) => (
          <Text key={l.name.en}>
            {l.name[lang]} — {l.level[lang]}
            {l.certificate && ` (${l.certificate})`}
          </Text>
        ))}

        <H2>{dict.sections.certificates}</H2>
        {certificates.map((c) => (
          <Text key={c.id}>
            {c.name} · {c.issuer}
            {c.date && ` · ${formatMonth(c.date, lang)}`}
          </Text>
        ))}

        <H2>{dict.sections.awards}</H2>
        {awards.map((a) => (
          <View key={a.id} style={s.item} wrap={false}>
            <Text style={s.title}>
              {a.title[lang]} · {a.event}
            </Text>
            <Text style={s.meta}>
              {a.organizer[lang]} · {formatMonth(a.date, lang)}
            </Text>
            <Text>{a.description[lang]}</Text>
          </View>
        ))}
      </Page>
    </Document>
  );
}

export const renderCv = (lang: Locale, cv: Cv) =>
  renderToBuffer(<CvDocument lang={lang} cv={cv} />);
