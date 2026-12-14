import CopyField from '../components/CopyField';
import PageHeader from '../components/PageHeader';
import { useT } from '../hooks/useLang';
import { usePageTitle } from '../hooks/usePageTitle';

const links = [
  { name: 'Discord', handle: 'lucasof', href: 'https://discordapp.com/users/319652568160534542' },
  { name: 'Email', handle: 'hi@lucasof.com', href: 'mailto:hi@lucasof.com' },
  { name: 'GitHub', handle: 'lucasdcampos', href: 'https://github.com/lucasdcampos' },
  { name: 'LinkedIn', handle: 'lucazof', href: 'https://linkedin.com/in/lucazof' },
  { name: 'X', handle: 'lucazof', href: 'https://x.com/lucazof' },
  { name: 'YouTube', handle: 'lucasof', href: 'https://youtube.com/@lucasof' },
  { name: 'Chess.com', handle: 'lucazof', href: 'https://chess.com/member/lucazof' },
];

export default function Contact() {
  const t = useT();
  usePageTitle(t('Contact', 'Contato'));

  return (
    <>
      <PageHeader title={t('Contact', 'Contato')}>
        {t(
          'If you want to talk about a project or just say hi, feel free to reach out. For quick chats, Discord is your best bet.',
          'Se quiser conversar sobre um projeto ou só dar um oi, fique à vontade para entrar em contato. Para conversas rápidas, o Discord é a melhor opção.'
        )}
      </PageHeader>

      <dl className="grid grid-cols-[7rem_1fr] gap-y-2.5">
        {links.map(({ name, handle, href }) => (
          <div key={name} className="contents">
            <dt className="text-muted">{name}</dt>
            <dd>
              <a href={href} target="_blank" rel="noopener noreferrer" className="link">
                {handle}
              </a>
            </dd>
          </div>
        ))}
      </dl>

      <section className="mt-14 border-t border-line pt-6">
        <h2 className="text-lg font-semibold">{t('GPG key', 'Chave GPG')}</h2>
        <p className="text-muted">
          {t('For encrypted communication, use', 'Para comunicação criptografada, use')}{' '}
          <a href="/lucasof-pub.asc" className="link">lucasof-pub.asc</a>.
        </p>
        <CopyField name={t('GPG fingerprint', 'Impressão digital GPG')} value="B7FC 5DD0 380C 5020 2D27  6F80 D32C D939 878E 94E1" />
      </section>

      <section className="mt-10 border-t border-line pt-6">
        <h2 className="text-lg font-semibold">{t('Buy me a coffee', 'Me pague um café')}</h2>
        <p className="text-muted">{t('Support my random projects with Bitcoin.', 'Apoie meus projetos aleatórios com Bitcoin.')}</p>
        <CopyField name={t('Bitcoin address', 'Endereço Bitcoin')} value="bc1qrfzjxcf49cnhpcawtqdggds5t39s4ms5xhjfkh" />
      </section>
    </>
  );
}
