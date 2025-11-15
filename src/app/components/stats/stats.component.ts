
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { HighchartsChartModule } from 'highcharts-angular';
import * as Highcharts from 'highcharts';
import { CardsStatsDTO, DeckStatsDTO, Rarete, rareteLabels } from 'src/app/models/models';



@Component({
  selector: 'app-stats',
  standalone: true,
  templateUrl: './stats.component.html',
  imports: [CommonModule, MatProgressBarModule, HighchartsChartModule],
  styleUrls: ['./stats.component.css'],
})
export class StatsComponent implements AfterViewInit {
  
  DeckStats: DeckStatsDTO[] = [];
  CardsStats: CardsStatsDTO | null = null;
  statsOfIndex : number = 0;
  ToutesLesCartes: boolean = true;
  PieData: { [key: string]: number } | undefined = undefined;
  BarData: { [key: string]: number } | undefined = undefined;
  ColumnData: { [key: string]: number[] } | undefined = undefined;
  Highcharts: typeof Highcharts = Highcharts; // required
  chartConstructor: string = 'chart'; // optional string, defaults to 'chart'
  CoutManaOptions: Highcharts.Options = {
    chart: {
      type: 'bar',
    },
    title: {
      text: 'Coût en mana',
    },
    xAxis: {
      min: 0,
      title: {
        text: 'Coût en mana'
      },
      categories: ['1', '3', '5'],
      crosshair: true,
      accessibility: {
        description: 'Coût en mana des cartes'
      }
    },
    yAxis: {
      min: 0,
      title: {
        text: 'Nombre de cartes'
      }
    },
    tooltip: {
      valueSuffix: ' Cartes'
    },
    plotOptions: { 
      bar: {
            dataLabels: {
                enabled: true, // Show data labels on bars
            }
        }
    },
    series: [{
      data: [ 
        { name: '1 mana', y: 6 },
        { name: '3 mana', y: 4 },
        { name: '5 mana', y: 1 }
      ],
      name: 'Nombre de cartes',	
      type: 'column'
    }]
  };// required
  NbCarteRareteOptions: Highcharts.Options = {
  chart: {
    type: 'pie'
  },
  title: {
    text: 'Nombre de cartes par rareté',
  },
  tooltip: {
    valueSuffix: ' Cartes'
  },
  plotOptions: {
    pie: {
      allowPointSelect: true,
      cursor: 'pointer',
      dataLabels: [{
        enabled: true,
        distance: 20
      }, {
        enabled: true,
        distance: -40,
        format: '{point.percentage:.1f}%',
        style: {
          fontSize: '1.2em',
          textOutline: 'none',
          opacity: 0.7
        },
        filter: {
          operator: '>',
          property: 'percentage',
          value: 10
        }
      }]}
    },
    series: [
    {
      type: 'pie',
      name: 'Nombre de cartes',     
      data: undefined
    }
  ]
};// required
  AttDefOptions: Highcharts.Options = {
      chart: {
      type: 'column'
    },
    title: {
      text: 'Attaque et Défense',
    },
    xAxis: {      
      title: {
        text: 'Nombre de points'
      },
      categories: undefined,
      crosshair: true,
      accessibility: {
        description: 'répartition des cartes par attaque et défense'
      }
    },
    yAxis: {
      min: 0,
      title: {
        text: 'Nombre de cartes'
      }
    },
    tooltip: {
      valueSuffix: ' cartes'
    },
    plotOptions: {
      column: {
        pointPadding: 0.2,
        borderWidth: 0
      }
    },
    series: [
    {
      type: 'column',
      name: 'Attaque',
      data: undefined
    },  
    {
      type: 'column',
      name: 'Défense',
      data: undefined
    }
  ]
};// required
  PieChart!: Highcharts.Chart;
  BarChart!: Highcharts.Chart;
  ColumnChart!: Highcharts.Chart;
  constructor(public service : ApiService) { }
 
 async ngAfterViewInit(){
    this.DeckStats = await this.service.getDeckStats();
    this.CardsStats = await this.service.getCardsStats();
    console.log(this.DeckStats);
    console.log(this.CardsStats); 
    this.PieChart = Highcharts.chart('Rarete', this.NbCarteRareteOptions);
    this.BarChart = Highcharts.chart('Cout', this.CoutManaOptions);
    this.ColumnChart = Highcharts.chart('AttDef', this.AttDefOptions);
    this.ChangeChartContent()
  }

  ChangeChartContent(){
    if(this.CardsStats && this.DeckStats && this.NbCarteRareteOptions && this.CoutManaOptions && this.AttDefOptions){
      if(this.ToutesLesCartes){
        this.PieData = this.CardsStats.rareteData;
        this.BarData = this.CardsStats.costData;        
        this.ColumnData = this.CardsStats.attaqueAndDefenseData;
      }
      else{
        this.PieData = this.DeckStats[this.statsOfIndex].rareteData;
        this.BarData = this.DeckStats[this.statsOfIndex].costData; 
        this.ColumnData = this.DeckStats[this.statsOfIndex].attaqueAndDefenseData;       
      }      
      let newdata;
      newdata = Object.entries(this.PieData).map(([key, value]) => ({
       name: key, 
       y: value
     }));
     this.PieChart.series[0].setData(newdata ,true)
     newdata = Object.entries(this.BarData).map(([key, value]) => ({
      name: key, 
      y: value
    }));
    this.BarChart.series[0].setData(newdata ,true)
    newdata = Object.entries(this.ColumnData).map(([key, value]) => ({
      x: Number(key), 
      y: value[0] // Example: Mapping first value in the array
    }));    
    this.ColumnChart.series[0].setData(newdata ,true)
    newdata = Object.entries(this.ColumnData).map(([key, value]) => ({
      x: Number(key), 
      y: value[1],
    }));
    this.ColumnChart.series[1].setData(newdata ,true)
    this.ColumnChart.xAxis[0].setCategories(Object.keys(newdata), true)
    console.log(this.PieData);
    console.log(this.BarData);
    console.log(this.ColumnData);
    }
  }
  onSortChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;    
    this.ToutesLesCartes = selectElement.value === 'cartes' ? true : false;
    this.statsOfIndex = selectElement.value === 'cartes' ? 0 : parseInt(selectElement.value);
    console.log(this.statsOfIndex); 
    console.log(this.ToutesLesCartes);
    this.ChangeChartContent()
  }

}
