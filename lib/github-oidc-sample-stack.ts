import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { GitHubActionsOidc } from './constructs/github-actions-oidc';

export class GithubOidcSampleStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: cdk.StackProps) {
    super(scope, id, props);

    new GitHubActionsOidc(this, 'GitHubActionsOidc',{
      gitHubOwner: 'kuchibaexpo218-cell',
      gitHubRepo: 'CDK_Chapter10',
    });
  }
}