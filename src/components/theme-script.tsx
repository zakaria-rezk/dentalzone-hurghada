export default function ThemeScript() {
  const js =
    "try{var t=localStorage.getItem('dz-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}";
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
