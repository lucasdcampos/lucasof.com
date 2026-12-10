import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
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
