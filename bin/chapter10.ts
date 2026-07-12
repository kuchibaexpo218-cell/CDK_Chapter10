#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { getAppParameters } from './parameter';
import { GithubOidcSampleStack } from '../lib/github-oidc-sample-stack';
import { LambdaStack } from '../lib/lambda-stack';

const app = new cdk.App();
const argContext = 'environment';
const envKey = app.node.tryGetContext(argContext) || 'prd'; // デフォルトをprdに
const appParameter = getAppParameters(envKey);

new GithubOidcSampleStack(app, 'CdkGithubOidcSampleStack',{
  env: {
    region: appParameter.env.region,
    account: app.node.tryGetContext('accountId') || appParameter.env.account,
  },
});

new LambdaStack(app, 'LambdaStack',{
  env: {
    region: appParameter.env.region,
    account: app.node.tryGetContext('accountId') || appParameter.env.account,
  },
});