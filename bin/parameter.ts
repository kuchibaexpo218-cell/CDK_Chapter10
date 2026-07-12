import type { Environment } from 'aws-cdk-lib';

export interface AppParameter {
  envName: string;
  projectName: string;
  env: Environment;
}

export const prdParameter: AppParameter = {
  envName: 'prd',
  projectName: 'prd-chapter10',
  env: {
    account: '590184003644', // ご自身のAWSアカウントIDに書き換えてください
    region: 'ap-northeast-1',
  }
}

// 環境名をキーにしてパラメータを設定
const appParameters: Record<string, AppParameter> = {
  prd: prdParameter
};

export const getAppParameters = (envKey: string): AppParameter => {
  if(!appParameters[envKey]){
    throw new Error(`Not found environment key: ${envKey}`);
  }
  return appParameters[envKey];
};