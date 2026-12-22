
type envInfo = 'qa' | 'uat' | 'dev'

const environments = {
    'qa': {
        'apiBaseURL': 'http://64.227.160.186:9000/',
        'uiBaseURL': 'http://phoenix.techwithjatin.com/'
    },
    'uat': {
        'apiBaseURL': 'http://64.227.160.186:9000/',
        'uiBaseURL': 'http://phoenix.techwithjatin.com/'
    },
    'dev': {
        'apiBaseURL': 'http://64.227.160.186:9000/',
        'uiBaseURL': 'http://phoenix.techwithjatin.com/'
    }
}

const envName = (process.env.ENV?.toLowerCase() ?? 'qa') as envInfo
console.log(envName)
if (environments[envName] == undefined) {
    throw new Error('Invalid Environment Please select qa, uat, dev')
}

export const ENV = environments[envName]
console.log(environments[envName])