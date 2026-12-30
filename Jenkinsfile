pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "thoufeek/simple-cicd"
        K8S_APP      = "simple-cicd"
    }

    stages {

        // 1. Pull the code from GitHub
        stage('1. Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/thoufeeks/simple-cicd.git'
            }
        }

        // 2. Scan the code for bugs & security issues
        stage('2. SonarQube Scan') {
            steps {
                withSonarQubeEnv('SonarQube') {
                    sh """
                        ${tool 'SonarScanner'}/bin/sonar-scanner \
                        -Dsonar.projectKey=simple-cicd \
                        -Dsonar.sources=.
                    """
                }
            }
        }

        // 3. Build the Docker image using the build number as the tag
        stage('3. Docker Build') {
            steps {
                sh "docker build -t ${DOCKER_IMAGE}:${BUILD_NUMBER} ."
            }
        }

        // 4. Log in safely and push the image to Docker Hub
        stage('4. Docker Push') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh '''
                        echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
                        docker push $DOCKER_IMAGE:$BUILD_NUMBER
                    '''
                }
            }
        }

        // 5. Deploy the new image to Kubernetes
        stage('5. Deploy to K8s') {
            steps {
                withCredentials([file(credentialsId: 'kubeconfig-prod', variable: 'KUBECONFIG')]) {
                    sh """
                        kubectl apply -f app.yaml
                        kubectl set image deployment/${K8S_APP} ${K8S_APP}=${DOCKER_IMAGE}:${BUILD_NUMBER}
                        kubectl rollout status deployment/${K8S_APP}
                    """
                }
            }
        }
    }

    post {
        success { echo 'Pipeline succeeded!' }
        failure { echo 'Pipeline failed. Check the logs.' }
    }
}
