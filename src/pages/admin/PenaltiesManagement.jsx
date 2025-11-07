import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import Button from '../../components/ui/Button'

export default function PenaltiesManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Penalties Management</h1>
        <p className="text-muted-foreground">Configure and manage late fees and penalties</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Penalty Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Penalty management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  )
}
