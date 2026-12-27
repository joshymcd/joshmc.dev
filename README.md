# Personal site

The production personal site is served at **https://joshmc.dev**.

## Deployment domains

SST uses the stage name to select the hostname:

| Stage | Domain |
| --- | --- |
| `production` (pushes to `main`) | `joshmc.dev` |
| `pr-123` (pull requests targeting `main`) | `pr-123.dev.joshmc.dev` |
| Other non-production stages | `<stage>.dev.joshmc.dev` |

Preview sites use subdomains of `dev.joshmc.dev`, leaving other direct
subdomains such as `tiramisu.joshmc.dev` available for independent applications.
SST manages each deployed stage’s domain, certificate and Route 53 records;
this configuration does not create a wildcard record or serve a site at
`dev.joshmc.dev` itself.

Existing preview stages previously used `<stage>.joshmc.dev`. Redeploy those
stages with the updated configuration to move them to the new hostname and
let SST reconcile their managed DNS records and certificates. Preview links
using the old hostnames will need updating. Production keeps the same hostname.

## TODO

- Replace Lucide brand icons (Github, LinkedIn, Twitter) in the footer with icons from Simple Icons (https://simpleicons.org/)
