package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"time"

	"github.com/gorilla/handlers"
	"github.com/gorilla/mux"
)

var dataDir = "./data"

type Portfolio struct {
	PersonalInfo   PersonalInfo     `json:"personalInfo"`
	Technologies   Technologies     `json:"technologies"`
	Education      []Education      `json:"education"`
	WorkExperience []WorkExperience `json:"workExperience"`
	Projects       []Project        `json:"projects"`
	Activities     []Activity       `json:"activities"`
	Certifications []Certification  `json:"certifications"`
	Interests      Interests        `json:"interests"`
}

type PersonalInfo struct {
	Name     string `json:"name"`
	Nickname string `json:"nickname"`
	Phone    string `json:"phone"`
	Email    string `json:"email"`
	Location string `json:"location"`
	GitHub   string `json:"github"`
	Website  string `json:"website"`
}

type Technologies struct {
	Languages  []string `json:"languages"`
	Frameworks []string `json:"frameworks"`
	Tools      []string `json:"tools"`
	Note       string   `json:"note"`
}

type Education struct {
	ID          string   `json:"id"`
	Institution string   `json:"institution"`
	Degree      string   `json:"degree"`
	StartDate   string   `json:"startDate"`
	EndDate     string   `json:"endDate"`
	GPA         string   `json:"gpa"`
	Courses     []string `json:"courses"`
}

type WorkExperience struct {
	ID          string   `json:"id"`
	Title       string   `json:"title"`
	Company     string   `json:"company"`
	StartDate   string   `json:"startDate"`
	EndDate     string   `json:"endDate"`
	Description []string `json:"description"`
}

type Project struct {
	ID           string   `json:"id"`
	Name         string   `json:"name"`
	Type         string   `json:"type"`
	Technologies []string `json:"technologies"`
	Description  string   `json:"description"`
	Link         string   `json:"link,omitempty"`
}

type Activity struct {
	ID          string `json:"id"`
	Title       string `json:"title"`
	Date        string `json:"date"`
	Description string `json:"description"`
}

type Certification struct {
	ID          string `json:"id"`
	Title       string `json:"title"`
	Score       string `json:"score,omitempty"`
	Date        string `json:"date"`
	Description string `json:"description"`
}

type Interests struct {
	Gaming  []string `json:"gaming"`
	Sports  []string `json:"sports"`
	Reading []string `json:"reading"`
}

func loadPortfolio() (*Portfolio, error) {
	dataPath := filepath.Join(dataDir, "portfolio.json")
	data, err := os.ReadFile(dataPath)
	if err != nil {
		return nil, err
	}

	var portfolio Portfolio
	err = json.Unmarshal(data, &portfolio)
	if err != nil {
		return nil, err
	}

	return &portfolio, nil
}

func savePortfolio(portfolio *Portfolio) error {
	if err := os.MkdirAll(dataDir, 0755); err != nil {
		return err
	}

	dataPath := filepath.Join(dataDir, "portfolio.json")
	data, err := json.MarshalIndent(portfolio, "", "  ")
	if err != nil {
		return err
	}

	return os.WriteFile(dataPath, data, 0644)
}

func getPortfolio(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(portfolio)
}

func updatePortfolio(w http.ResponseWriter, r *http.Request) {
	var portfolio Portfolio
	if err := json.NewDecoder(r.Body).Decode(&portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if err := savePortfolio(&portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{"status": "success"})
}

func updatePersonalInfo(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	var info PersonalInfo
	if err := json.NewDecoder(r.Body).Decode(&info); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	portfolio.PersonalInfo = info

	if err := savePortfolio(portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(portfolio.PersonalInfo)
}

func addWorkExperience(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	var exp WorkExperience
	if err := json.NewDecoder(r.Body).Decode(&exp); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	exp.ID = fmt.Sprintf("exp-%d", time.Now().Unix())
	portfolio.WorkExperience = append(portfolio.WorkExperience, exp)

	if err := savePortfolio(portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(exp)
}

func updateWorkExperience(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	var updatedExp WorkExperience
	if err := json.NewDecoder(r.Body).Decode(&updatedExp); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	for i, exp := range portfolio.WorkExperience {
		if exp.ID == id {
			updatedExp.ID = id
			portfolio.WorkExperience[i] = updatedExp
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(updatedExp)
			return
		}
	}

	http.Error(w, "Work experience not found", http.StatusNotFound)
}

func deleteWorkExperience(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	for i, exp := range portfolio.WorkExperience {
		if exp.ID == id {
			portfolio.WorkExperience = append(portfolio.WorkExperience[:i], portfolio.WorkExperience[i+1:]...)
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(map[string]string{"status": "deleted"})
			return
		}
	}

	http.Error(w, "Work experience not found", http.StatusNotFound)
}

func addProject(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	var project Project
	if err := json.NewDecoder(r.Body).Decode(&project); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	project.ID = fmt.Sprintf("proj-%d", time.Now().Unix())
	portfolio.Projects = append(portfolio.Projects, project)

	if err := savePortfolio(portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(project)
}

func updateProject(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	var updatedProject Project
	if err := json.NewDecoder(r.Body).Decode(&updatedProject); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	for i, project := range portfolio.Projects {
		if project.ID == id {
			updatedProject.ID = id
			portfolio.Projects[i] = updatedProject
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(updatedProject)
			return
		}
	}

	http.Error(w, "Project not found", http.StatusNotFound)
}

func deleteProject(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	for i, project := range portfolio.Projects {
		if project.ID == id {
			portfolio.Projects = append(portfolio.Projects[:i], portfolio.Projects[i+1:]...)
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(map[string]string{"status": "deleted"})
			return
		}
	}

	http.Error(w, "Project not found", http.StatusNotFound)
}

func addActivity(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	var activity Activity
	if err := json.NewDecoder(r.Body).Decode(&activity); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	activity.ID = fmt.Sprintf("act-%d", time.Now().Unix())
	portfolio.Activities = append(portfolio.Activities, activity)

	if err := savePortfolio(portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(activity)
}

func updateActivity(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	var updatedActivity Activity
	if err := json.NewDecoder(r.Body).Decode(&updatedActivity); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	for i, activity := range portfolio.Activities {
		if activity.ID == id {
			updatedActivity.ID = id
			portfolio.Activities[i] = updatedActivity
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(updatedActivity)
			return
		}
	}

	http.Error(w, "Activity not found", http.StatusNotFound)
}

func deleteActivity(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	for i, activity := range portfolio.Activities {
		if activity.ID == id {
			portfolio.Activities = append(portfolio.Activities[:i], portfolio.Activities[i+1:]...)
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(map[string]string{"status": "deleted"})
			return
		}
	}

	http.Error(w, "Activity not found", http.StatusNotFound)
}

func addEducation(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	var education Education
	if err := json.NewDecoder(r.Body).Decode(&education); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	education.ID = fmt.Sprintf("edu-%d", time.Now().Unix())
	portfolio.Education = append(portfolio.Education, education)

	if err := savePortfolio(portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(education)
}

func updateEducation(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	var updatedEducation Education
	if err := json.NewDecoder(r.Body).Decode(&updatedEducation); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	for i, education := range portfolio.Education {
		if education.ID == id {
			updatedEducation.ID = id
			portfolio.Education[i] = updatedEducation
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(updatedEducation)
			return
		}
	}

	http.Error(w, "Education not found", http.StatusNotFound)
}

func deleteEducation(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	for i, education := range portfolio.Education {
		if education.ID == id {
			portfolio.Education = append(portfolio.Education[:i], portfolio.Education[i+1:]...)
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(map[string]string{"status": "deleted"})
			return
		}
	}

	http.Error(w, "Education not found", http.StatusNotFound)
}

func addCertification(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	var cert Certification
	if err := json.NewDecoder(r.Body).Decode(&cert); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	cert.ID = fmt.Sprintf("cert-%d", time.Now().Unix())
	portfolio.Certifications = append(portfolio.Certifications, cert)

	if err := savePortfolio(portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(cert)
}

func updateCertification(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	var updatedCert Certification
	if err := json.NewDecoder(r.Body).Decode(&updatedCert); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	for i, cert := range portfolio.Certifications {
		if cert.ID == id {
			updatedCert.ID = id
			portfolio.Certifications[i] = updatedCert
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(updatedCert)
			return
		}
	}

	http.Error(w, "Certification not found", http.StatusNotFound)
}

func deleteCertification(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	for i, cert := range portfolio.Certifications {
		if cert.ID == id {
			portfolio.Certifications = append(portfolio.Certifications[:i], portfolio.Certifications[i+1:]...)
			if err := savePortfolio(portfolio); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(map[string]string{"status": "deleted"})
			return
		}
	}

	http.Error(w, "Certification not found", http.StatusNotFound)
}

func updateTechnologies(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	var tech Technologies
	if err := json.NewDecoder(r.Body).Decode(&tech); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	portfolio.Technologies = tech

	if err := savePortfolio(portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(portfolio.Technologies)
}

func updateInterests(w http.ResponseWriter, r *http.Request) {
	portfolio, err := loadPortfolio()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	var interests Interests
	if err := json.NewDecoder(r.Body).Decode(&interests); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	portfolio.Interests = interests

	if err := savePortfolio(portfolio); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(portfolio.Interests)
}

func main() {
	r := mux.NewRouter()

	// API routes
	r.HandleFunc("/api/portfolio", getPortfolio).Methods("GET")
	r.HandleFunc("/api/portfolio", updatePortfolio).Methods("PUT")

	// Personal Info
	r.HandleFunc("/api/personal-info", updatePersonalInfo).Methods("PUT")

	// Work Experience
	r.HandleFunc("/api/work-experience", addWorkExperience).Methods("POST")
	r.HandleFunc("/api/work-experience/{id}", updateWorkExperience).Methods("PUT")
	r.HandleFunc("/api/work-experience/{id}", deleteWorkExperience).Methods("DELETE")

	// Projects
	r.HandleFunc("/api/projects", addProject).Methods("POST")
	r.HandleFunc("/api/projects/{id}", updateProject).Methods("PUT")
	r.HandleFunc("/api/projects/{id}", deleteProject).Methods("DELETE")

	// Activities
	r.HandleFunc("/api/activities", addActivity).Methods("POST")
	r.HandleFunc("/api/activities/{id}", updateActivity).Methods("PUT")
	r.HandleFunc("/api/activities/{id}", deleteActivity).Methods("DELETE")

	// Education
	r.HandleFunc("/api/education", addEducation).Methods("POST")
	r.HandleFunc("/api/education/{id}", updateEducation).Methods("PUT")
	r.HandleFunc("/api/education/{id}", deleteEducation).Methods("DELETE")

	// Certifications
	r.HandleFunc("/api/certifications", addCertification).Methods("POST")
	r.HandleFunc("/api/certifications/{id}", updateCertification).Methods("PUT")
	r.HandleFunc("/api/certifications/{id}", deleteCertification).Methods("DELETE")

	// Technologies
	r.HandleFunc("/api/technologies", updateTechnologies).Methods("PUT")

	// Interests
	r.HandleFunc("/api/interests", updateInterests).Methods("PUT")

	// CORS middleware
	corsHandler := handlers.CORS(
		handlers.AllowedOrigins([]string{"http://localhost:3000", "http://localhost:5173"}),
		handlers.AllowedMethods([]string{"GET", "POST", "PUT", "DELETE", "OPTIONS"}),
		handlers.AllowedHeaders([]string{"Content-Type"}),
	)(r)

	port := ":8080"
	fmt.Printf("Server starting on port %s\n", port)
	log.Fatal(http.ListenAndServe(port, corsHandler))
}
