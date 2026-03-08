import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { agentRoute } from './routes/agent.js'
import { observatoryRoute } from './routes/observatory.js'
import { onboardingRoute } from './routes/onboarding.js'
import { widgetsRoute } from './routes/widgets.js'
import { persistenceGet, persistencePost } from './routes/persistence.js'
import { contentSummaryRoute } from './routes/content-summary.js'
import { chatkitSessionRoute } from './routes/chatkit-session.js'

const app = new Hono()

app.use('/*', cors({ origin: ['http://localhost:3000', 'http://localhost:3001'] }))

app.post('/api/agent', agentRoute)
app.post('/api/observatory', observatoryRoute)
app.post('/api/onboarding', onboardingRoute)
app.get('/api/widgets', widgetsRoute)
app.get('/api/persistence', persistenceGet)
app.post('/api/persistence', persistencePost)
app.post('/api/content/summary', contentSummaryRoute)
app.post('/api/chatkit/session', chatkitSessionRoute)

const port = parseInt(process.env.AGENT_PORT || '3001', 10)

serve({ fetch: app.fetch, port }, () => {
  console.log(`Agent server running on http://localhost:${port}`)
})
