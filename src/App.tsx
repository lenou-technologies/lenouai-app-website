import { Route, Switch, Router as WouterRouter } from 'wouter';
import Home from '@/pages/home';
import About from '@/pages/about';
import Guide from '@/pages/guide';
import { SupportMoved, ContactMoved, PrivacyMoved, TermsMoved } from '@/pages/moved';
import NotFound from '@/pages/not-found';

function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')} ssrPath={ssrPath}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/support" component={SupportMoved} />
        <Route path="/guide" component={Guide} />
        <Route path="/contact" component={ContactMoved} />
        <Route path="/privacy" component={PrivacyMoved} />
        <Route path="/terms" component={TermsMoved} />
        <Route component={NotFound} />
      </Switch>
    </WouterRouter>
  );
}

export default App;
