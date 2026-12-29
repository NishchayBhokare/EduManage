import { Component, ChangeDetectionStrategy, signal, effect } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-admission',
  imports: [ReactiveFormsModule],
  templateUrl: './admission.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './admission.scss'
})
export class Admission {
  admissionForm:FormGroup;
  checkbox = signal<boolean>(false);

  constructor(private fb:FormBuilder){

    this.admissionForm = this.fb.group({
      studentDetails:this.fb.group({
          studentName:['', Validators.required],
          dob:['',Validators.required],
          gender:['',Validators.required],
          age:['',Validators.required, Validators.min(3), Validators.max(18)],
          bloodGroup:[''],
          religion:['', Validators.required],
          casteCategory:['', Validators.required],
          nationality:['', Validators.required],
          motherTongue:['',Validators.required],
          aadhaar:['',Validators.required]
      }),

      admissionDetails:this.fb.group({
          admissionClass:['', Validators.required],
          academicYear:['', Validators.required],
          prevSchool:[''],
          reasonLeaving:['']
      }),

      father:this.fb.group({
        name:['', Validators.required],
        qualification:['', Validators.required],
        occupation:['', Validators.required],
        office:[''],
        contact:['', Validators.required],
        email:[''],
        aadhaar:['', Validators.required]
      }),

      mother:this.fb.group({
        name:['', Validators.required],
        qualification:['', Validators.required],
        occupation:['', Validators.required],
        office:[''],
        contact:['', Validators.required],
        email:[''],
        aadhaar:['', Validators.required]
      }), 
      
      guardian:this.fb.group({
        name:[''],
        relation:[''],
        contact:[''],
        address:['']
      }),

      addressDetails:this.fb.group({
        presentAddress:['', Validators.required],
        permanentAddress:['', Validators.required],
        emergencyContact:['', Validators.required],
        altContact:['', Validators.required]
      }),

      documents:this.fb.group({
        studentPhoto:[null, Validators.required]
      }),

      declaration:this.fb.group({
        agree:[false,Validators.requiredTrue],
        declarationDate:['',Validators.required]
      })
    })

    // effect(()=>{
    //   console.log(this.checkbox());
    // })
  }
  
  copyAddress(event:Event){

    const isChecked = (event.target as HTMLInputElement).checked;

    const present = this.admissionForm.get('addressDetails.presentAddress');
    const permanent = this.admissionForm.get('addressDetails.permanentAddress');

    if(isChecked && present && permanent){
      permanent.setValue(present.value);
      permanent.disable();
    }
    else{
      permanent?.enable();
    }

  }


  //Libraries used for pdf generations are 1. HTMLtoCanvas, 2. JsPDF.
  generatePDF():void{
    // console.log(this.admissionForm.value);
    const content = document.getElementById('pdf');

    if(content){
      content.style.display = 'block';
      html2canvas(content).then((canvas)=>{
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p','mm','a4');
        const imageProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imageProps.height * pdfWidth)/imageProps.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('admission-form.pdf');
      })
      content.style.display = 'none';
    }
  }

  onImageSelect(event:Event){
    const file = (event.target as HTMLInputElement).files?.[0];

    if(file){
      const reader = new FileReader();

      reader.onload = () =>{
        this.admissionForm.get('documents.studentPhoto')?.setValue(reader.result);
      }

      reader.readAsDataURL(file);
    }
  }
  
}
