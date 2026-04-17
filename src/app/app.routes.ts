import { Routes } from '@angular/router';
import { Admin } from './Component/admin/admin';
import { compatForm } from '@angular/forms/signals/compat';
import { Component } from '@angular/core';
import { User } from './Component/user/user';
import { DataBinding } from './Component/data-binding/data-binding';
import { Crud } from './Component/crud/crud';
import { ReactiveCrud } from './Component/reactive-crud/reactive-crud';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'data-binding',
        pathMatch: 'full'
    },

    {
        path: 'admin',
        component: Admin
    },
    {
        path: 'user',
        component: User
    },
    {
        path: 'data-binding',
        component: DataBinding
    },
    {
        path:'Crud',
        component:Crud
    },
    {   
        path:'Reactive',
        component:ReactiveCrud
    }
];
