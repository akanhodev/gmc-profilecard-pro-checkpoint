import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Sarah Johnson",
        bio: "Full-stack developer passionate about creating elegant solutions to complex problems. Love working with React and modern web technologies.",
        imgSrc:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
        profession: "Software Engineer",
      },
      shows: false,
      timeSinceMounted: 0,
    };
    this.intervalId = null;
  }

  componentDidMount() {
    // Start the interval when component mounts
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clear the interval when component unmounts
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  render() {
    const { Person, shows, timeSinceMounted } = this.state;

    return (
      <div className="app-container">
        <div className="content-wrapper">
          <div className="card">
            <h1 className="title">Profile Viewer</h1>

            <div className="timer-container">
              <p className="timer-text">
                Time since component mounted:
                <span className="timer-value">
                  {this.formatTime(timeSinceMounted)}
                </span>
              </p>
            </div>

            <div className="button-container">
              <button onClick={this.toggleShow} className="toggle-button">
                {shows ? "Hide Profile" : "Show Profile"}
              </button>
            </div>

            {shows && (
              <div className="profile-container">
                <div className="profile-content">
                  <img
                    src={Person.imgSrc}
                    alt={Person.fullName}
                    className="profile-image"
                  />
                  <h2 className="profile-name">{Person.fullName}</h2>
                  <p className="profile-profession">{Person.profession}</p>
                  <p className="profile-bio">{Person.bio}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default App;
