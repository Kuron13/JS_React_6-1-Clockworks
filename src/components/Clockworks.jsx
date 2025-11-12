import React from 'react';
import { useState } from 'react';

export class Clockworks extends React.Component {

  constructor() {
    super();
    this.state = {
      clockworksList: [{name: 'Лондон', timezone: '+00:00'}, {name: 'Москва', timezone: '+03:00'}, {name: 'Екатеринбург', timezone: '+05:00'}]
    }  

    this.intervalIds = new Map();

    this.handleSubmit = this.handleSubmit.bind(this);
    this.deleteClockwork = this.deleteClockwork.bind(this);
    this.ClockworkShow = this.ClockworkShow.bind(this);
    this.render = this.render.bind(this);
  }

  componentDidMount() {
    this.startAllClocks();
  }

  componentWillUnmount() {
    this.clearAllIntervals();
  }

  startAllClocks() {
    this.state.clockworksList.forEach((clock, index) => {this.startClockTimer(index)})
  }

  startClockTimer(index) {
    const intervalId = setInterval(() => {
      this.forceUpdate();
    }, 1000);
    this.intervalIds.set(index, intervalId);
  }

  clearClockTimer(index) {
    if (this.intervalIds.has(index)) {
      clearInterval(this.intervalIds.get(index));
      this.intervalIds.delete(index);
    }
  }

  clearAllIntervals() {
    for (const intervalId of this.intervalIds.values()) {
      clearInterval(intervalId);
    }
    this.intervalIds.clear();
  }

  handleSubmit(e) {
    e.preventDefault();

    const newName = e.target.querySelector('.name').value
    const newTimezone = e.target.querySelector('.timezone').value

    if (!newName || !newTimezone) {
      console.log('Возврат из-за пустого поля')
      return;
    }
    
    const updatedClocks = [...this.state.clockworksList, {'name': newName, 'timezone': newTimezone}];

    this.setState({ clockworksList: updatedClocks })
    e.target.reset();
  }


  deleteClockwork(index) {
    this.clearClockTimer(index);
    this.setState ({ clockworksList: this.state.clockworksList.filter((_, i) => i !== index) });
  };  

  FormAddTimezone () {
    return (
      <form className='form' onSubmit={this.handleSubmit}>
        <div className='input-box'>
          <label htmlFor='name'>Название</label>
          <input type='text' id='name' className='input-zone name' placeholder="Место" />
        </div>
        <div className='input-box'>
          <label htmlFor='timezone'>Временная зона</label>
          <input type='text' id='timezone' className='input-zone timezone' placeholder="Время" />
        </div>
        <button type='submit' className='btn-add'>Добавить</button>
      </form>
    )
  };

  ClockHandsShow({ zone = '+00:00' }) {
    const zoneHour = parseInt(zone.split(':')[0]);
    const now = new Date();
    const utcOffset = now.getTimezoneOffset() / 60
    const localOffset = zoneHour + utcOffset;

    const correctTime = new Date(now.getTime() + localOffset * 3600 * 1000);
    const seconds = correctTime.getSeconds();
    const minutes = correctTime.getMinutes();
    const hours = correctTime.getHours();

    const secondDeg = seconds * 6;
    const minuteDeg = minutes * 6 + seconds * 0.1;
    const hourDeg = hours * 30 + minutes * 0.5;
    
    return (
      <div className='hands'>
        <div className='hand hand-second' style={{background: 'gray', rotate: `${secondDeg}deg`}}></div> 
        <div className='hand hand-minute' style={{rotate: `${minuteDeg}deg`}}></div>
        <div className='hand  hand-hour' style={{height: '30px', width: '3px', rotate: `${hourDeg}deg`}}></div>  
      </div>
    )
  };

  ClockworkShow({ clockwork, onDelete }) {
    return (
      <div className='clockwork'>
        <div>{clockwork.name}</div>
        <div>{clockwork.timezone}</div>
        <div className='clockwork-box'>
          <button onClick={onDelete} className='btn-del' style={{ border: '1px solid black', background: 'none', cursor: 'pointer' }}>
            ✘
          </button>
          <div className='clockwork-circle'>
            <this.ClockHandsShow zone={clockwork.timezone} />
          </div>
        </div>
      </div>
    )

  };


  render() {
    const clockworks = this.state.clockworksList;

    return (
      <div className='form-container'>
        {this.FormAddTimezone()}
        <div className='clockworks-content'>
          {clockworks.length > 0 && clockworks.map((clock, i) => (<this.ClockworkShow key={i} clockwork={clock} onDelete={() => this.deleteClockwork(i)} />))}
        </div>
      </div>
    );
  }

}