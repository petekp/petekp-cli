import { render } from 'ink'
import App, { StaticView } from './app'

const interactive = Boolean(process.stdin.isTTY && process.stdout.isTTY)

render(interactive ? <App /> : <StaticView />)
