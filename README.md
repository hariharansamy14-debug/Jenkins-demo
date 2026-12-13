# Jenkins CI/CD Demo

## 1. Install Jenkins with Docker access
```bash
docker run -d --name jenkins -p 8080:8080 -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -u root jenkins/jenkins:lts
docker exec jenkins sh -c "apt-get update && apt-get install -y docker.io curl"
```
Open http://localhost:8080, unlock with `docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword`, install suggested plugins.

## 2. Push this folder to a GitHub repo (branch `main`).

## 3. Create the job
New Item -> Pipeline (use "Multibranch Pipeline" if keeping the `when { branch 'main' }` line) -> Pipeline script from SCM -> Git -> repo URL, branch `*/main`, Script Path `Jenkinsfile`.

## 4. Trigger on each commit
- Already included: `pollSCM` every 2 minutes.
- Instant: GitHub repo -> Settings -> Webhooks -> `http://<jenkins-host>:8080/github-webhook/` (push events), and tick "GitHub hook trigger for GITScm polling" in the job.

## 5. Test
Edit `app.js`, `git commit && git push`, watch the Build -> Test -> Deploy stages in the Jenkins dashboard, then visit http://localhost:3000.
