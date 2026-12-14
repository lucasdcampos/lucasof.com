import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useLang } from '../hooks/useLang';
import { usePageTitle } from '../hooks/usePageTitle';

function Chapter({ when, children }: { when: string; children: ReactNode }) {
  return (
    <section className="sm:grid sm:grid-cols-[6rem_1fr]">
      <h2 className="text-lg leading-[1.6] font-semibold">{when}</h2>
      <div className="mt-1 max-w-[39rem] space-y-4 sm:mt-0">{children}</div>
    </section>
  );
}

function ProjectLink({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Link to={`/projects/${id}`} className="link">
      {children}
    </Link>
  );
}

export default function About() {
  const { lang } = useLang();
  return lang === 'pt' ? <AboutPt /> : <AboutEn />;
}

function AboutPt() {
  usePageTitle('Sobre');

  return (
    <>
      <PageHeader title="Sobre">Como saí dos mods de Minecraft e cheguei aos pagamentos com cripto.</PageHeader>

      <div className="space-y-9">
        <Chapter when="2015">
          <p>
            Comecei a programar aos 10 anos, escrevendo programas simples em VB.NET e criando mods
            de Minecraft com Java.
          </p>
        </Chapter>

        <Chapter when="2018">
          <p>
            Passei para C# com a Unity. No ano anterior, eu tinha feito um jogo de plataforma no
            Construct 2, e anos depois eu o refaria na Unity como{' '}
            <ProjectLink id="cold-race">Cold Race</ProjectLink>.
          </p>
        </Chapter>

        <Chapter when="2021">
          <p>
            Foi quando comecei a levar a programação a sério. O remake do Cold Race é dessa época, e
            é um dos projetos que me ensinaram a programar.
          </p>
          <p>
            Depois disso, levei o C# para fora da Unity e comecei a construir minhas próprias
            aplicações. Também me interessei por programação de baixo nível e de sistemas, e dá para
            ver isso no que fiz em seguida: <ProjectLink id="spot">Spot</ProjectLink>, uma game
            engine, <ProjectLink id="libra">Libra</ProjectLink>, uma linguagem de programação em
            português, e <ProjectLink id="svm">SVM</ProjectLink>, uma pequena máquina virtual que
            escrevi para aprender C.
          </p>
        </Chapter>

        <Chapter when="2024">
          <p>Entrei na faculdade: Análise e Desenvolvimento de Sistemas na Fatec.</p>
        </Chapter>

        <Chapter when="2025">
          <p>
            Entrei na Decentralized Security Labs como desenvolvedor full stack, trabalhando no
            ecossistema cripto. Lá, sou o principal desenvolvedor do{' '}
            <ProjectLink id="alfred-space">Alfred Space</ProjectLink>.
          </p>
        </Chapter>

        <Chapter when="Hoje">
          <p>
            No meio do caminho, a IA apareceu e deixou o desenvolvimento muito mais rápido. Ainda
            gosto de escrever um pouco de código à mão de vez em quando.
          </p>
          <p>
            Você pode ver esses e outros projetos na{' '}
            <Link to="/projects" className="link">página de projetos</Link>. Se quiser conversar
            sobre qualquer um deles, ou só dar um oi,{' '}
            <Link to="/contact" className="link">entre em contato</Link>.
          </p>
        </Chapter>
      </div>
    </>
  );
}

function AboutEn() {
  usePageTitle('About');

  return (
    <>
      <PageHeader title="About">How I went from Minecraft mods to crypto payments.</PageHeader>

      <div className="space-y-9">
        <Chapter when="2015">
          <p>
            I started programming when I was 10, writing simple programs in VB.NET and modding
            Minecraft with Java.
          </p>
        </Chapter>

        <Chapter when="2018">
          <p>
            I moved to C# with Unity. The year before, I had made a platform game in Construct 2,
            and years later I would remake it in Unity as{' '}
            <ProjectLink id="cold-race">Cold Race</ProjectLink>.
          </p>
        </Chapter>

        <Chapter when="2021">
          <p>
            This is when I got serious about programming. The Cold Race remake is from this time,
            and it is one of the projects that taught me how to program.
          </p>
          <p>
            After that, I took C# outside of Unity and started to build my own applications. I also
            got interested in low-level and systems programming, and you can see it in what I made
            next: <ProjectLink id="spot">Spot</ProjectLink>, a game engine,{' '}
            <ProjectLink id="libra">Libra</ProjectLink>, a programming language in Portuguese, and{' '}
            <ProjectLink id="svm">SVM</ProjectLink>, a tiny virtual machine that I wrote to learn C.
          </p>
        </Chapter>

        <Chapter when="2024">
          <p>
            I started college: Systems Analysis and Development at Fatec, the São Paulo College of
            Technology.
          </p>
        </Chapter>

        <Chapter when="2025">
          <p>
            I joined Decentralized Security Labs as a full stack developer, working in the crypto
            ecosystem. There, I am the main developer of{' '}
            <ProjectLink id="alfred-space">Alfred Space</ProjectLink>.
          </p>
        </Chapter>

        <Chapter when="Today">
          <p>
            Somewhere along the way, AI showed up and made development much faster. I still like to
            write some code by hand every now and then.
          </p>
          <p>
            You can see these and other projects on the{' '}
            <Link to="/projects" className="link">projects page</Link>. If you want to talk about any
            of it, or just say hi, <Link to="/contact" className="link">get in touch</Link>.
          </p>
        </Chapter>
      </div>
    </>
  );
}
