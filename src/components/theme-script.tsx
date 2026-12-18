export default function ThemeScript() {
  const js =
    "try{var t=localStorage.getItem('dz-theme');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}";
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
