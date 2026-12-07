import Link from 'next/link';
import {
  legalLinks,
  quickLinks,
  siteConfig,
  socialLinks,
  type LinkItem,
} from '@/config/site';

function FooterLink({ item }: { item: LinkItem }) {
  const className = 'text-soft transition-colors duration-300 hover:text-accent';
  const isExternal = /^(https?:|mailto:)/.test(item.href);

  if (isExternal) {
    return (
      <a
        href={item.href}
        className={className}
        {...(item.href.startsWith('http')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} className={className}>
      {item.label}
    </Link>
  );
}

function FooterColumn({
  title,
  items,
  emptyText,
}: {
  title: string;
  items: readonly LinkItem[];
  emptyText?: string;
}) {
  return (
    <div>
      <h2 className='mb-5 text-sm font-bold text-white'>{title}</h2>
      <ul className='flex flex-col gap-3 text-sm'>
        {items.length > 0 ? (
          items.map((item) => (
            <li key={item.href}>
              <FooterLink item={item} />
            </li>
          ))
        ) : (
          <li className='text-muted'>{emptyText}</li>
        )}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className='border-t border-line bg-elevated'>
      <div className='container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]'>
        <div>
          <p className='text-xl font-bold'>
            <span dir='ltr' className='inline-block tracking-[0.18em]'>
              {siteConfig.name}
            </span>
          </p>
          <p className='mt-4 max-w-sm text-sm text-soft'>{siteConfig.description}</p>
          <address className='mt-6 flex flex-col gap-2 text-sm not-italic text-soft'>
            {siteConfig.address ? (
              <span dir='ltr' className='text-start'>
                {siteConfig.address}
              </span>
            ) : null}
            <a
              href={`mailto:${siteConfig.email}`}
              dir='ltr'
              className='w-fit transition-colors duration-300 hover:text-accent'
            >
              {siteConfig.email}
            </a>
          </address>
        </div>

        <FooterColumn title='دسترسی سریع' items={quickLinks} />
        <FooterColumn title='قوانین' items={legalLinks} />
        <FooterColumn
          title='شبکه‌های اجتماعی'
          items={socialLinks}
          emptyText='به‌زودی'
        />
      </div>

      <div className='border-t border-line'>
        <p className='container-page py-6 text-sm text-muted'>
          © {year} <span dir='ltr'>{siteConfig.name}</span>. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
