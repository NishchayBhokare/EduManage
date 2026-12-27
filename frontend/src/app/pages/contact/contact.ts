import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ContactForm } from '../../components/contact-form/contact-form';
import { Map } from '../../components/map/map';

@Component({
  selector: 'app-contact',
  imports: [ContactForm, Map],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './contact.scss',
})
export class Contact {}
