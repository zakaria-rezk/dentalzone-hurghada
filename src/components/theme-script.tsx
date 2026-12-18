export default function ThemeScript() {
  const js =
    "try{var t=localStorage.getItem('dz-theme');if(t!=='light'&&t!=='dark'){t='light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}";
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
