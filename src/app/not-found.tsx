import { ButtonLink } from '@/components/ui/ButtonLink';
import { StatusPage } from '@/components/ui/StatusPage';

export default function NotFound() {
  return (
    <StatusPage
      code='404'
      title='صفحه‌ای که دنبالش بودید پیدا نشد'
      description='ممکن است آدرس اشتباه وارد شده باشد یا صفحه جابه‌جا شده باشد. از لینک‌های زیر برای ادامه استفاده کنید.'
    >
      <ButtonLink href='/' arrow>
        بازگشت به خانه
      </ButtonLink>
      <ButtonLink href='/case-studies' variant='secondary'>
        مشاهده نمونه‌کارها
      </ButtonLink>
    </StatusPage>
  );
}
