/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "joshmcdev",
      removal: input?.stage === "production" ? "remove" : "remove",
      protect: false,
      home: "aws",
      providers: {
        aws: {
          region: "eu-west-2",
        },
      },
      region: "eu-west-2",
    };
  },
  async run() {
    // Keep the apex for production and isolate preview stages from app subdomains.
    const domain =
      $app.stage === "production"
        ? "joshmc.dev"
        : `${$app.stage}.dev.joshmc.dev`;

    new sst.aws.Astro("PersonalSite", {
      domain: domain,
    });
  },
  console: {
    autodeploy: {
      target(event) {
        if (
          event.type === "branch" &&
          event.branch === "main" &&
          event.action === "pushed"
        ) {
          return { stage: "production" };
        }

        if (event.type === "pull_request" && event.base === "main") {
          return { stage: `pr-${event.number}` };
        }
      },
    },
  },
});
