import { LightningElement,api } from 'lwc';

export default class ShowAccountLwc extends LightningElement {

    accounts = [];
    _value;

    @api
    get value() {
        return this._value;
    }

    set value(value) {
        this._value = value;
        this.processData();
    }

    processData() {
        try {
            if (this._value) {

                let updatedValue = [];

                this._value.accountOptions.map(record => {

                    // Rating Color Logic
                    let ratingClass = '';
                    if (record.rating === 'Hot') {
                        ratingClass = 'rating-hot';
                    } 
                    else if (record.rating === 'Warm') {
                        ratingClass = 'rating-warm';
                    } 
                    else if (record.rating === 'Cold') {
                        ratingClass = 'rating-cold';
                    }

                    // Website Formatting
                    let websiteUrl = record.website;
                    if (websiteUrl && !websiteUrl.startsWith('http')) {
                        websiteUrl = 'https://' + websiteUrl;
                    }

                    updatedValue.push({
                        ...record,
                        ratingClass
                        
                    });

                });

                this.accounts = updatedValue;
            }
        } catch (error) {
            console.log('Error = ' + JSON.stringify(error));
        }
    }

}