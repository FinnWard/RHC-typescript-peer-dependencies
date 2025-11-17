import '@rijkshuisstijl-community/design-tokens/dist/index.css'; // design tokens importeren
import '@rijkshuisstijl-community/components-css/dist/index.css'; // css importeren
import { Button, Link, TextInput } from '@rijkshuisstijl-community/components-react'; // React-component importeren

function App() {
  return (
    <div className="rhc-theme">
      {/* geef alle thema tokens mee aan child components voor styling */}
      <Button >Click Here!</Button>
      <Link href={undefined} >test</Link>
      <TextInput ></TextInput>
    </div>
  );
}

export default App;