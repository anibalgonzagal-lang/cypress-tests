pipeline {
    agent any

    stages {
        stage('Instalar dependencias') {
            steps {
                bat '''
                cd C:\\jenkins_home\\cypress-tests
                npm install
                '''
            }
        }

        stage('Ejecutar Cypress') {
            steps {
                bat '''
                cd C:\\jenkins_home\\cypress-tests
                npx cypress run
                '''
            }
        }
    }

    post {
        always {
            echo 'Pipeline finalizado'
        }
        success {
            echo 'Tests OK'
        }
        failure {
            echo 'Tests FALLARON'
        }
    }
}