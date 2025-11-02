import { useState, useEffect } from 'react'

const API_BASE = '/api'

function Admin() {
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('personal')
  const [message, setMessage] = useState({ type: '', text: '' })

  useEffect(() => {
    fetchPortfolio()
  }, [])

  const fetchPortfolio = async () => {
    try {
      const response = await fetch(`${API_BASE}/portfolio`)
      const data = await response.json()
      setPortfolio(data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching portfolio:', error)
      showMessage('error', 'Error loading portfolio')
      setLoading(false)
    }
  }

  const showMessage = (type, text) => {
    setMessage({ type, text })
    setTimeout(() => setMessage({ type: '', text: '' }), 3000)
  }

  const updatePersonalInfo = async (data) => {
    try {
      const response = await fetch(`${API_BASE}/personal-info`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Personal info updated successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to update personal info')
      }
    } catch (error) {
      showMessage('error', 'Error updating personal info')
    }
  }

  const addWorkExperience = async (data) => {
    try {
      const response = await fetch(`${API_BASE}/work-experience`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Work experience added successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to add work experience')
      }
    } catch (error) {
      showMessage('error', 'Error adding work experience')
    }
  }

  const updateWorkExperience = async (id, data) => {
    try {
      const response = await fetch(`${API_BASE}/work-experience/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Work experience updated successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to update work experience')
      }
    } catch (error) {
      showMessage('error', 'Error updating work experience')
    }
  }

  const deleteWorkExperience = async (id) => {
    if (!confirm('Are you sure you want to delete this work experience?')) return
    try {
      const response = await fetch(`${API_BASE}/work-experience/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        showMessage('success', 'Work experience deleted successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to delete work experience')
      }
    } catch (error) {
      showMessage('error', 'Error deleting work experience')
    }
  }

  const addProject = async (data) => {
    try {
      const response = await fetch(`${API_BASE}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Project added successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to add project')
      }
    } catch (error) {
      showMessage('error', 'Error adding project')
    }
  }

  const updateProject = async (id, data) => {
    try {
      const response = await fetch(`${API_BASE}/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Project updated successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to update project')
      }
    } catch (error) {
      showMessage('error', 'Error updating project')
    }
  }

  const deleteProject = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    try {
      const response = await fetch(`${API_BASE}/projects/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        showMessage('success', 'Project deleted successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to delete project')
      }
    } catch (error) {
      showMessage('error', 'Error deleting project')
    }
  }

  const addActivity = async (data) => {
    try {
      const response = await fetch(`${API_BASE}/activities`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Activity added successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to add activity')
      }
    } catch (error) {
      showMessage('error', 'Error adding activity')
    }
  }

  const updateActivity = async (id, data) => {
    try {
      const response = await fetch(`${API_BASE}/activities/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Activity updated successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to update activity')
      }
    } catch (error) {
      showMessage('error', 'Error updating activity')
    }
  }

  const deleteActivity = async (id) => {
    if (!confirm('Are you sure you want to delete this activity?')) return
    try {
      const response = await fetch(`${API_BASE}/activities/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        showMessage('success', 'Activity deleted successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to delete activity')
      }
    } catch (error) {
      showMessage('error', 'Error deleting activity')
    }
  }

  const addEducation = async (data) => {
    try {
      const response = await fetch(`${API_BASE}/education`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Education added successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to add education')
      }
    } catch (error) {
      showMessage('error', 'Error adding education')
    }
  }

  const updateEducation = async (id, data) => {
    try {
      const response = await fetch(`${API_BASE}/education/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Education updated successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to update education')
      }
    } catch (error) {
      showMessage('error', 'Error updating education')
    }
  }

  const deleteEducation = async (id) => {
    if (!confirm('Are you sure you want to delete this education entry?')) return
    try {
      const response = await fetch(`${API_BASE}/education/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        showMessage('success', 'Education deleted successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to delete education')
      }
    } catch (error) {
      showMessage('error', 'Error deleting education')
    }
  }

  const addCertification = async (data) => {
    try {
      const response = await fetch(`${API_BASE}/certifications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Certification added successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to add certification')
      }
    } catch (error) {
      showMessage('error', 'Error adding certification')
    }
  }

  const updateCertification = async (id, data) => {
    try {
      const response = await fetch(`${API_BASE}/certifications/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Certification updated successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to update certification')
      }
    } catch (error) {
      showMessage('error', 'Error updating certification')
    }
  }

  const deleteCertification = async (id) => {
    if (!confirm('Are you sure you want to delete this certification?')) return
    try {
      const response = await fetch(`${API_BASE}/certifications/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        showMessage('success', 'Certification deleted successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to delete certification')
      }
    } catch (error) {
      showMessage('error', 'Error deleting certification')
    }
  }

  const updateTechnologies = async (data) => {
    try {
      const response = await fetch(`${API_BASE}/technologies`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Technologies updated successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to update technologies')
      }
    } catch (error) {
      showMessage('error', 'Error updating technologies')
    }
  }

  const updateInterests = async (data) => {
    try {
      const response = await fetch(`${API_BASE}/interests`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        showMessage('success', 'Interests updated successfully')
        fetchPortfolio()
      } else {
        showMessage('error', 'Failed to update interests')
      }
    } catch (error) {
      showMessage('error', 'Error updating interests')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    )
  }

  if (!portfolio) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-red-600">Error loading portfolio</div>
      </div>
    )
  }

  const tabs = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'technologies', label: 'Technologies' },
    { id: 'education', label: 'Education' },
    { id: 'work', label: 'Work Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'activities', label: 'Activities' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'interests', label: 'Interests' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      {message.text && (
        <div
          className={`mb-4 p-4 rounded ${
            message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div className="border-b mb-6">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow p-6">
        {activeTab === 'personal' && (
          <PersonalInfoForm data={portfolio.personalInfo} onSubmit={updatePersonalInfo} />
        )}
        {activeTab === 'technologies' && (
          <TechnologiesForm data={portfolio.technologies} onSubmit={updateTechnologies} />
        )}
        {activeTab === 'education' && (
          <EducationManager
            items={portfolio.education}
            onAdd={addEducation}
            onUpdate={updateEducation}
            onDelete={deleteEducation}
          />
        )}
        {activeTab === 'work' && (
          <WorkExperienceManager
            items={portfolio.workExperience}
            onAdd={addWorkExperience}
            onUpdate={updateWorkExperience}
            onDelete={deleteWorkExperience}
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsManager
            items={portfolio.projects}
            onAdd={addProject}
            onUpdate={updateProject}
            onDelete={deleteProject}
          />
        )}
        {activeTab === 'activities' && (
          <ActivitiesManager
            items={portfolio.activities}
            onAdd={addActivity}
            onUpdate={updateActivity}
            onDelete={deleteActivity}
          />
        )}
        {activeTab === 'certifications' && (
          <CertificationsManager
            items={portfolio.certifications}
            onAdd={addCertification}
            onUpdate={updateCertification}
            onDelete={deleteCertification}
          />
        )}
        {activeTab === 'interests' && (
          <InterestsForm data={portfolio.interests} onSubmit={updateInterests} />
        )}
      </div>
    </div>
  )
}

// Form Components
function PersonalInfoForm({ data, onSubmit }) {
  const [formData, setFormData] = useState(data)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Personal Information</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nickname</label>
          <input
            type="text"
            value={formData.nickname}
            onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input
            type="text"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">GitHub</label>
          <input
            type="text"
            value={formData.github}
            onChange={(e) => setFormData({ ...formData, github: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
          <input
            type="text"
            value={formData.website}
            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>
      <button
        type="submit"
        className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
      >
        Save Changes
      </button>
    </form>
  )
}

function TechnologiesForm({ data, onSubmit }) {
  const [formData, setFormData] = useState(data)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const addItem = (field) => {
    const item = prompt('Enter new item:')
    if (item) {
      setFormData({ ...formData, [field]: [...formData[field], item] })
    }
  }

  const removeItem = (field, index) => {
    setFormData({
      ...formData,
      [field]: formData[field].filter((_, i) => i !== index),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Technologies</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Languages</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.languages.map((lang, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm flex items-center gap-2"
            >
              {lang}
              <button
                type="button"
                onClick={() => removeItem('languages', idx)}
                className="text-primary-700 hover:text-primary-900"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => addItem('languages')}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          + Add Language
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Frameworks</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.frameworks.map((fw, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2"
            >
              {fw}
              <button
                type="button"
                onClick={() => removeItem('frameworks', idx)}
                className="text-blue-700 hover:text-blue-900"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => addItem('frameworks')}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          + Add Framework
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Tools</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.tools.map((tool, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-2"
            >
              {tool}
              <button
                type="button"
                onClick={() => removeItem('tools', idx)}
                className="text-green-700 hover:text-green-900"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => addItem('tools')}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          + Add Tool
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Note</label>
        <input
          type="text"
          value={formData.note}
          onChange={(e) => setFormData({ ...formData, note: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <button
        type="submit"
        className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
      >
        Save Changes
      </button>
    </form>
  )
}

function WorkExperienceManager({ items, onAdd, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Work Experience</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
        >
          {showAddForm ? 'Cancel' : '+ Add Experience'}
        </button>
      </div>

      {showAddForm && (
        <WorkExperienceForm
          onSubmit={(data) => {
            onAdd(data)
            setShowAddForm(false)
          }}
        />
      )}

      <div className="space-y-4 mt-6">
        {items.map((item) => (
          <div key={item.id} className="border rounded-lg p-4">
            {editingId === item.id ? (
              <WorkExperienceForm
                data={item}
                onSubmit={(data) => {
                  onUpdate(item.id, data)
                  setEditingId(null)
                }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-primary-600">{item.company}</p>
                    <p className="text-gray-600 text-sm">{item.startDate} - {item.endDate}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(item.id)}
                      className="text-primary-600 hover:text-primary-700 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <ul className="list-disc list-inside text-gray-700">
                  {item.description.map((desc, idx) => (
                    <li key={idx}>{desc}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function WorkExperienceForm({ data, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    data || {
      title: '',
      company: '',
      startDate: '',
      endDate: '',
      description: [],
    }
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const addDescription = () => {
    const desc = prompt('Enter description item:')
    if (desc) {
      setFormData({ ...formData, description: [...formData.description, desc] })
    }
  }

  const removeDescription = (index) => {
    setFormData({
      ...formData,
      description: formData.description.filter((_, i) => i !== index),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
          <input
            type="text"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
          <input
            type="text"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <div className="space-y-2 mb-2">
          {formData.description.map((desc, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="flex-1 px-3 py-2 bg-gray-100 rounded">{desc}</span>
              <button
                type="button"
                onClick={() => removeDescription(idx)}
                className="text-red-600 hover:text-red-700"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addDescription}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          + Add Description Item
        </button>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
        >
          {data ? 'Update' : 'Add'} Experience
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

function ProjectsManager({ items, onAdd, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Projects</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
        >
          {showAddForm ? 'Cancel' : '+ Add Project'}
        </button>
      </div>

      {showAddForm && (
        <ProjectForm
          onSubmit={(data) => {
            onAdd(data)
            setShowAddForm(false)
          }}
        />
      )}

      <div className="space-y-4 mt-6">
        {items.map((item) => (
          <div key={item.id} className="border rounded-lg p-4">
            {editingId === item.id ? (
              <ProjectForm
                data={item}
                onSubmit={(data) => {
                  onUpdate(item.id, data)
                  setEditingId(null)
                }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <span className="text-sm text-gray-600">{item.type}</span>
                    <p className="text-gray-700 mt-2">{item.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(item.id)}
                      className="text-primary-600 hover:text-primary-700 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {item.technologies.map((tech, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectForm({ data, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    data || {
      name: '',
      type: '',
      description: '',
      technologies: [],
      link: '',
    }
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const addTechnology = () => {
    const tech = prompt('Enter technology:')
    if (tech) {
      setFormData({ ...formData, technologies: [...formData.technologies, tech] })
    }
  }

  const removeTechnology = (index) => {
    setFormData({
      ...formData,
      technologies: formData.technologies.filter((_, i) => i !== index),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <input
            type="text"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            rows="3"
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Link (optional)</label>
          <input
            type="text"
            value={formData.link}
            onChange={(e) => setFormData({ ...formData, link: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Technologies</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-2"
            >
              {tech}
              <button
                type="button"
                onClick={() => removeTechnology(idx)}
                className="text-gray-700 hover:text-gray-900"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={addTechnology}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          + Add Technology
        </button>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
        >
          {data ? 'Update' : 'Add'} Project
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

function ActivitiesManager({ items, onAdd, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Activities</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
        >
          {showAddForm ? 'Cancel' : '+ Add Activity'}
        </button>
      </div>

      {showAddForm && (
        <ActivityForm
          onSubmit={(data) => {
            onAdd(data)
            setShowAddForm(false)
          }}
        />
      )}

      <div className="space-y-4 mt-6">
        {items.map((item) => (
          <div key={item.id} className="border rounded-lg p-4">
            {editingId === item.id ? (
              <ActivityForm
                data={item}
                onSubmit={(data) => {
                  onUpdate(item.id, data)
                  setEditingId(null)
                }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.date}</p>
                    <p className="text-gray-700 mt-2">{item.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(item.id)}
                      className="text-primary-600 hover:text-primary-700 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ActivityForm({ data, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    data || {
      title: '',
      date: '',
      description: '',
    }
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
        <input
          type="text"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          rows="4"
          required
        />
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
        >
          {data ? 'Update' : 'Add'} Activity
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

function CertificationsManager({ items, onAdd, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Certifications</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
        >
          {showAddForm ? 'Cancel' : '+ Add Certification'}
        </button>
      </div>

      {showAddForm && (
        <CertificationForm
          onSubmit={(data) => {
            onAdd(data)
            setShowAddForm(false)
          }}
        />
      )}

      <div className="space-y-4 mt-6">
        {items.map((item) => (
          <div key={item.id} className="border rounded-lg p-4">
            {editingId === item.id ? (
              <CertificationForm
                data={item}
                onSubmit={(data) => {
                  onUpdate(item.id, data)
                  setEditingId(null)
                }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    {item.score && <p className="text-primary-600">{item.score}</p>}
                    <p className="text-gray-600 text-sm">{item.date}</p>
                    <p className="text-gray-700 mt-2">{item.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(item.id)}
                      className="text-primary-600 hover:text-primary-700 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function CertificationForm({ data, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    data || {
      title: '',
      score: '',
      date: '',
      description: '',
    }
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Score (optional)</label>
        <input
          type="text"
          value={formData.score}
          onChange={(e) => setFormData({ ...formData, score: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
        <input
          type="text"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          rows="4"
          required
        />
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
        >
          {data ? 'Update' : 'Add'} Certification
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

function EducationManager({ items, onAdd, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Education</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
        >
          {showAddForm ? 'Cancel' : '+ Add Education'}
        </button>
      </div>

      {showAddForm && (
        <EducationForm
          onSubmit={(data) => {
            onAdd(data)
            setShowAddForm(false)
          }}
        />
      )}

      <div className="space-y-4 mt-6">
        {items.map((item) => (
          <div key={item.id} className="border rounded-lg p-4">
            {editingId === item.id ? (
              <EducationForm
                data={item}
                onSubmit={(data) => {
                  onUpdate(item.id, data)
                  setEditingId(null)
                }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{item.degree}</h3>
                    <p className="text-gray-700">{item.institution}</p>
                    <p className="text-gray-600 text-sm">{item.startDate} - {item.endDate}</p>
                    {item.gpa && <p className="text-gray-600">GPA: {item.gpa}</p>}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(item.id)}
                      className="text-primary-600 hover:text-primary-700 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                {item.courses && item.courses.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {item.courses.map((course, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function EducationForm({ data, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    data || {
      institution: '',
      degree: '',
      startDate: '',
      endDate: '',
      gpa: '',
      courses: [],
    }
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const addCourse = () => {
    const course = prompt('Enter course name:')
    if (course) {
      setFormData({ ...formData, courses: [...formData.courses, course] })
    }
  }

  const removeCourse = (index) => {
    setFormData({
      ...formData,
      courses: formData.courses.filter((_, i) => i !== index),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Institution</label>
          <input
            type="text"
            value={formData.institution}
            onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Degree</label>
          <input
            type="text"
            value={formData.degree}
            onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
          <input
            type="text"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
          <input
            type="text"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">GPA (optional)</label>
          <input
            type="text"
            value={formData.gpa}
            onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Courses</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.courses.map((course, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-2"
            >
              {course}
              <button
                type="button"
                onClick={() => removeCourse(idx)}
                className="text-gray-700 hover:text-gray-900"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={addCourse}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          + Add Course
        </button>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
        >
          {data ? 'Update' : 'Add'} Education
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

function InterestsForm({ data, onSubmit }) {
  const [formData, setFormData] = useState(data)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const addItem = (field) => {
    const item = prompt('Enter new item:')
    if (item) {
      setFormData({ ...formData, [field]: [...formData[field], item] })
    }
  }

  const removeItem = (field, index) => {
    setFormData({
      ...formData,
      [field]: formData[field].filter((_, i) => i !== index),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Interests</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Gaming</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.gaming.map((item, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-2"
            >
              {item}
              <button
                type="button"
                onClick={() => removeItem('gaming', idx)}
                className="text-gray-700 hover:text-gray-900"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => addItem('gaming')}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          + Add Gaming Interest
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Sports</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.sports.map((item, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-2"
            >
              {item}
              <button
                type="button"
                onClick={() => removeItem('sports', idx)}
                className="text-gray-700 hover:text-gray-900"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => addItem('sports')}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          + Add Sport
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Reading</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.reading.map((item, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-2"
            >
              {item}
              <button
                type="button"
                onClick={() => removeItem('reading', idx)}
                className="text-gray-700 hover:text-gray-900"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => addItem('reading')}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          + Add Reading Interest
        </button>
      </div>

      <button
        type="submit"
        className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
      >
        Save Changes
      </button>
    </form>
  )
}

export default Admin
