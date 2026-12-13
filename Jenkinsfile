pipeline {
    agent any

    environment {
        IMAGE     = "jenkins-demo"
        CONTAINER = "jenkins-demo-app"
        TAG       = "${env.BUILD_NUMBER}"
    }

    triggers {
        // Fallback trigger: poll Git every 2 min (use GitHub webhook for instant builds)
        pollSCM('H/2 * * * *')
    }

    options {
        timestamps()
        timeout(time: 15, unit: 'MINUTES')
    }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }

        stage('Build') {
            steps {
                sh 'docker build -t $IMAGE:$TAG -t $IMAGE:latest .'
            }
        }

        stage('Test') {
            steps {
                sh 'docker run --rm $IMAGE:$TAG npm test'
            }
        }

        stage('Deploy') {
            when { branch 'main' }   // remove this line if using a plain (non-multibranch) Pipeline job
            steps {
                sh '''
                    docker rm -f $CONTAINER || true
                    docker run -d --name $CONTAINER -p 3000:3000 $IMAGE:$TAG
                    sleep 3
                    curl -f http://localhost:3000 
                '''
            }
        }
    }

    post {
        success { echo "Deployed build #${env.BUILD_NUMBER} -> http://<server>:3000" }
        failure { echo 'Pipeline failed - check the stage logs.' }
        always  { sh 'docker image prune -f || true' }
    }
}
