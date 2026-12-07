/** عبارات انگلیسیِ داخل پرانتز را ایزوله می‌کند تا پرانتزها در متن فارسی معکوس نشوند. */
const PATTERN = /(\([^()]*[A-Za-z][^()]*\))/;

export function BidiText({ children }: { children: string }) {
  return (
    <>
      {children.split(PATTERN).map((part, index) =>
        index % 2 === 1 ? (
          <bdi key={index} dir='ltr'>
            {part}
          </bdi>
        ) : (
          part
        ),
      )}
    </>
  );
}
