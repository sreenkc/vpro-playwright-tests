import appConfig from '../../config/config.json';

export type EnvironmentName = keyof typeof appConfig.environments;

export function getActiveEnvironment(): { name: EnvironmentName; baseUrl: string } {
  const name = appConfig.activeEnvironment as EnvironmentName;
  return {
    name,
    baseUrl: appConfig.environments[name].baseurl,
  };
}
